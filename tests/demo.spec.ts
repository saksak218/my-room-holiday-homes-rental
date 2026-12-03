import { expect, test, type Page } from "@playwright/test";
import { dubaiToday, staffIdentities } from "../lib/site";

function secret(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(name + " is required to run the demo tests");
  return value;
}

async function unlock(page: Page, path = "/") {
  await page.goto(path);
  await expect(page.getByRole("heading", { name: "Client preview" })).toBeVisible();
  await page.getByLabel("Review passphrase").fill(secret("DEMO_REVIEW_PASSPHRASE"));
  await page.getByRole("button", { name: "Open preview" }).click();
  await expect(page).toHaveURL((url) => url.pathname === path.split("?")[0], { timeout: 15_000 });
}

async function signIn(page: Page, role: keyof typeof staffIdentities) {
  await page.goto("/admin/sign-in");
  await page.getByLabel("Staff email").fill(staffIdentities[role].email);
  await page.getByLabel("Password", { exact: true }).fill(secret(role === "manager" ? "DEMO_MANAGER_PASSWORD" : "DEMO_STAFF_PASSWORD"));
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { name: /Welcome, Demo/ })).toBeVisible();
}

test("mobile renters can refine search, save homes and share four comparisons", async ({ page, browser }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await unlock(page);
  await expect(page.getByRole("heading", { name: "Feel at home in Dubai." })).toBeVisible();
  expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(390);

  await page.goto("/properties");
  await page.getByRole("button", { name: "Filter homes" }).click();
  const filters = page.getByRole("dialog");
  await filters.getByLabel("Home type").selectOption("studio");
  await filters.getByRole("button", { name: "Apply filters" }).click();
  await expect(page).toHaveURL(/type=studio/);
  await expect(page.getByRole("heading", { name: "2 homes" })).toBeVisible();

  await page.getByRole("link", { name: "Clear filters" }).click();
  const cards = page.locator(".home-card");
  await expect(cards).toHaveCount(6);
  await cards.first().getByRole("button", { name: "Save home" }).click();
  for (let index = 0; index < 4; index++) await cards.nth(index).getByRole("button", { name: "Compare" }).click();
  await expect(page.getByLabel("Comparison selection")).toContainText("4 of 4");
  await page.getByLabel("Comparison selection").getByRole("link", { name: "Compare" }).click();
  await expect(page.getByRole("table").locator("thead th")).toHaveCount(5);
  await expect(page.getByRole("rowheader", { name: "Monthly rent" })).toBeVisible();
  expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(390);

  const share = new URL(page.url());
  const recipient = await browser.newPage({ baseURL: share.origin });
  await unlock(recipient, share.pathname + share.search);
  await expect(recipient.getByRole("table").locator("thead th")).toHaveCount(5);
  await recipient.close();

  await page.goto("/saved");
  await expect(page.locator(".home-card")).toHaveCount(1);
  await page.locator(".home-card h3 a").click();
  await page.getByRole("button", { name: /All .* photos/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("dialog").getByRole("button", { name: "Next" }).click();
  await expect(page.getByRole("dialog")).toContainText("2 /");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await page.goto("/recently-viewed");
  await expect(page.locator(".home-card")).toHaveCount(1);
});

test("a simulated enquiry reaches staff and the enquiry role has limited access", async ({ page }) => {
  await unlock(page, "/properties/sunlit-furnished-studio");
  await page.getByRole("button", { name: "WhatsApp preview" }).click();
  await expect(page.getByRole("dialog")).toContainText("Sunlit Furnished Studio");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.getByRole("button", { name: "Enquire about this home" }).click();
  const form = page.getByRole("dialog");
  await form.getByLabel("Preferred move-in date").fill(dubaiToday());
  await form.getByRole("button", { name: "Submit demo enquiry" }).click();
  await expect(form).toContainText("Demo enquiry recorded");
  const reference = (await form.innerText()).match(/Reference ([0-9A-F]+)/)?.[1];
  expect(reference).toBeTruthy();

  await signIn(page, "enquiry");
  await expect(page.getByRole("link", { name: "Manage listings" })).toHaveCount(0);
  await page.goto("/admin/listings");
  await expect(page).toHaveURL(/\/admin$/);
  const upload = await page.request.post("/api/uploads", { headers: { origin: new URL(page.url()).origin }, data: {} });
  expect(upload.status()).toBe(403);

  await page.goto("/admin/enquiries");
  const entry = page.locator("article").filter({ hasText: "#" + reference });
  await expect(entry).toContainText("Alex Morgan");
  await entry.getByLabel("Status").selectOption("in_progress");
  await entry.getByLabel("Assigned to").selectOption({ label: "Demo Enquiry Staff" });
  await entry.getByRole("button", { name: "Update enquiry" }).click();
  await expect(entry.getByRole("status")).toHaveText("Enquiry updated.");
  await page.reload();
  await expect(entry.getByLabel("Status")).toHaveValue("in_progress");
  await expect(entry.getByLabel("Assigned to").locator(":checked")).toHaveText("Demo Enquiry Staff");
});

test("managers can create a draft, upload privately, publish and archive", async ({ page, browser }) => {
  await unlock(page);
  await signIn(page, "manager");
  await page.goto("/admin/listings/new");
  const title = "Verification Studio " + Date.now();
  await page.getByLabel("Listing title").fill(title);
  await page.getByLabel("Headline").fill("A representative studio for the upload walkthrough.");
  await page.getByLabel("Description").fill("This temporary listing verifies the manager workflow for the demo.");
  await page.getByLabel("Floor area").fill("540");
  await page.getByLabel("Monthly rent").fill("6700");
  await page.getByRole("button", { name: "Create draft" }).click();
  await expect(page.getByRole("heading", { name: title })).toBeVisible();

  await page.getByLabel("Photo", { exact: true }).setInputFiles("public/images/collection-0.webp");
  await page.getByLabel("Photo description").fill("Illustrative furnished studio with a city view");
  await page.getByRole("button", { name: "Add photo" }).click();
  await expect(page.getByRole("status")).toHaveText("Photo added.");
  const photo = page.getByRole("img", { name: "Illustrative furnished studio with a city view" });
  await expect(photo).toBeVisible();
  const media = (await photo.getAttribute("src"))!;
  const guest = await browser.newPage({ baseURL: new URL(page.url()).origin });
  await unlock(guest);
  expect((await guest.request.get(media)).status()).toBe(404);

  await page.getByLabel("Publication status").selectOption("published");
  await page.getByRole("button", { name: "Save listing" }).click();
  const publicLink = page.getByRole("link", { name: "View published listing" });
  await expect(publicLink).toBeVisible();
  const property = (await publicLink.getAttribute("href"))!;
  expect((await guest.request.get(media)).status()).toBe(200);
  await guest.goto(property);
  await expect(guest.getByRole("heading", { name: title })).toBeVisible();
  await expect(guest.locator(".price")).toContainText("6,700");

  await page.getByLabel("Publication status").selectOption("archived");
  await page.getByRole("button", { name: "Save listing" }).click();
  await expect(publicLink).toHaveCount(0);
  expect((await guest.request.get(media)).status()).toBe(404);
  await guest.goto(property);
  await expect(guest.getByRole("heading", { name: "This page is unavailable." })).toBeVisible();
  await guest.close();
});
