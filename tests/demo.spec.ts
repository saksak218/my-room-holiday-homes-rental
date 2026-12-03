import { expect, test, type Locator, type Page } from "@playwright/test";
import { dubaiToday, staffIdentities } from "../lib/site";

function secret(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(name + " is required to run the demo tests");
  return value;
}

async function signIn(page: Page, role: keyof typeof staffIdentities) {
  await page.goto("/admin/sign-in");
  await page.getByLabel("Staff email").fill(staffIdentities[role].email);
  await page.getByLabel("Password", { exact: true }).fill(secret(role === "manager" ? "DEMO_MANAGER_PASSWORD" : "DEMO_STAFF_PASSWORD"));
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { name: /Welcome, Demo/ })).toBeVisible();
}

async function chooseOption(page: Page, scope: Page | Locator, label: string, option: string) {
  await scope.getByRole("combobox", { name: label, exact: true }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
}

test("homepage search submits the selected filters and Dubai move-in date", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const search = page.getByRole("form", { name: "Find a home" });
  const location = search.getByRole("combobox", { name: "Location" });
  await location.press("Enter");
  await expect(page.getByRole("listbox")).toBeVisible();
  await page.getByRole("option", { name: "Al Khail Heights" }).click();
  await expect(location).toBeFocused();

  await search.getByRole("combobox", { name: "Home type" }).click();
  await page.getByRole("option", { name: "Studio" }).click();
  await search.getByRole("combobox", { name: "Monthly budget" }).click();
  await page.getByRole("option", { name: "AED 7,000 max" }).click();

  const calendarButton = search.getByRole("button", { name: "Move-in date", exact: true });
  await calendarButton.press("Enter");
  const calendar = page.getByRole("dialog", { name: "Choose a move-in date" });
  await expect(calendar.getByRole("grid")).toBeVisible();
  await calendar.getByRole("button", { name: /today/i }).click();
  await expect(calendar).toHaveCount(0);
  await expect(calendarButton).toBeFocused();

  await calendarButton.press("Enter");
  await expect(calendar.getByRole("grid")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(calendarButton).toBeFocused();
  await search.getByRole("button", { name: "Search homes" }).click();
  await expect(page).toHaveURL(/\/properties\?/);
  expect(Object.fromEntries(new URL(page.url()).searchParams)).toEqual({
    area: "al-khail-heights",
    moveIn: dubaiToday(),
    type: "studio",
    max: "7000",
  });
  await expect(page.getByText(/Date matches use sample availability/)).toBeVisible();
});

test("journal previews stay compact at desktop and phone widths", async ({ page }) => {
  await page.setViewportSize({ width: 1304, height: 900 });
  await page.goto("/");
  await expect(page.locator(".featured .home-card")).toHaveCount(6);
  const journal = page.getByRole("region", { name: "Dubai rental guides" });
  const previews = journal.locator(".journal-card-image");
  await expect(previews).toHaveCount(3);
  const desktop = await previews.evaluateAll((images) => images.map((image) => image.clientWidth));
  expect(desktop.every((width) => width > 0 && width <= 96)).toBe(true);

  await page.setViewportSize({ width: 390, height: 844 });
  const mobile = await previews.evaluateAll((images) => images.map((image) => image.clientWidth));
  expect(mobile.every((width) => width > 0 && width <= 106)).toBe(true);
  await page.getByRole("link", { name: "Talk to the rental team", exact: true }).click();
  await expect(page).toHaveURL(/\/contact$/);
});

test("mobile renters can refine search, save homes and share four comparisons", async ({ page, browser }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Find your place in Dubai." })).toBeVisible();
  const testimonials = page.getByRole("region", { name: "Guest testimonials" });
  await expect(testimonials.getByText("Fictional guest quotes for this client demo.")).toBeVisible();
  await expect(testimonials.locator("blockquote")).toHaveCount(3);
  await page.getByRole("link", { name: "See a sample comparison" }).click();
  await expect(page.getByRole("table").locator("thead th")).toHaveCount(3);
  await page.goBack();
  await page.getByRole("link", { name: "Read the journal", exact: true }).click();
  await expect(page.locator(".journal-card")).toHaveCount(6);
  await page.getByRole("link", { name: "Studio or one-bedroom?", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Studio or one-bedroom?" })).toBeVisible();
  const previousReviewUrl = await page.request.get("/review", { maxRedirects: 0 });
  expect(previousReviewUrl.status()).toBe(307);
  expect(previousReviewUrl.headers().location).toBe("/");
  expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(390);

  await page.goto("/properties");
  await page.getByRole("button", { name: "Filter homes" }).click();
  const filters = page.getByRole("dialog");
  await chooseOption(page, filters, "Home type", "Studio");
  await filters.getByRole("button", { name: "Apply filters" }).click();
  await expect(page).toHaveURL(/type=studio/);
  await expect(page.getByRole("heading", { name: "5 homes", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Studios", exact: true })).toHaveAttribute("aria-current", "true");

  await page.getByRole("link", { name: "Clear filters" }).click();
  const cards = page.locator(".home-card");
  await expect(page.getByRole("heading", { name: "19 homes", exact: true })).toBeVisible();
  await expect(cards).toHaveCount(9);
  await page.getByRole("link", { name: "Next", exact: true }).click();
  await expect(page.getByLabel("Results pages")).toContainText("Page 2 of 3");
  await page.getByRole("link", { name: "Previous", exact: true }).click();
  await expect(page.getByLabel("Results pages")).toContainText("Page 1 of 3");
  await expect(cards.first().getByRole("heading")).toHaveText("Sunlit Furnished Studio");
  await cards.first().getByRole("button", { name: "Next photo" }).click();
  await expect(cards.first().getByText("2 / 2")).toBeVisible();
  await cards.first().getByRole("button", { name: "Previous photo" }).click();
  await cards.first().getByRole("button", { name: "Save home" }).click();
  for (let index = 0; index < 4; index++) await cards.nth(index).getByRole("button", { name: "Compare" }).click();
  await expect(page.getByLabel("Comparison selection")).toContainText("4 of 4");
  await page.getByLabel("Comparison selection").getByRole("link", { name: "Compare" }).click();
  await expect(page.getByRole("table").locator("thead th")).toHaveCount(5);
  await expect(page.getByRole("rowheader", { name: "Monthly rent" })).toBeVisible();
  expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBe(390);

  const share = new URL(page.url());
  const recipient = await browser.newPage({ baseURL: share.origin });
  await recipient.goto(share.pathname + share.search);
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
  await page.goto("/properties/sunlit-furnished-studio");
  await page.getByRole("button", { name: "WhatsApp preview" }).click();
  await expect(page.getByRole("dialog")).toContainText("Sunlit Furnished Studio");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.getByRole("button", { name: "Enquire about this home" }).click();
  const form = page.getByRole("dialog", { name: "Enquire about this home" });
  await chooseOption(page, form, "Sample contact", "Sam Taylor");
  await expect(form.getByLabel("Sample email")).toHaveValue("sam@example.com");
  await chooseOption(page, form, "Sample contact", "Alex Morgan");
  await form.getByRole("button", { name: "Preferred move-in date" }).click();
  await page.getByRole("dialog", { name: "Choose a move-in date" }).getByRole("button", { name: /today/i }).click();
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
  await chooseOption(page, entry, "Status", "In progress");
  await chooseOption(page, entry, "Assigned to", "Demo Enquiry Staff");
  await entry.getByRole("button", { name: "Update enquiry" }).click();
  await expect(entry.getByRole("status")).toHaveText("Enquiry updated.");
  await page.reload();
  await expect(entry.getByRole("combobox", { name: "Status", exact: true })).toHaveText("In progress");
  await expect(entry.getByRole("combobox", { name: "Assigned to" })).toHaveText("Demo Enquiry Staff");
});

test("managers can create a draft, upload privately, publish and archive", async ({ page, browser }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/sign-in$/);
  const guestUpload = await page.request.post("/api/uploads", { data: {} });
  expect(guestUpload.status()).toBe(403);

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
  expect((await guest.request.get(media)).status()).toBe(404);
  await guest.goto("/");
  const featuredTitle = guest.getByRole("heading", { name: title, exact: true });
  await expect(featuredTitle).toHaveCount(0);

  await page.getByLabel("Show in featured homes").check();
  await chooseOption(page, page, "Publication status", "Published");
  await page.getByRole("button", { name: "Save listing" }).click();
  const publicLink = page.getByRole("link", { name: "View published listing" });
  await expect(publicLink).toBeVisible();
  const property = (await publicLink.getAttribute("href"))!;
  expect((await guest.request.get(media)).status()).toBe(200);
  await guest.reload();
  await expect(featuredTitle).toBeVisible();
  await guest.goto(property);
  await expect(guest.getByRole("heading", { name: title })).toBeVisible();
  await expect(guest.locator(".price")).toContainText("6,700");

  await chooseOption(page, page, "Publication status", "Archived");
  await page.getByRole("button", { name: "Save listing" }).click();
  await expect(publicLink).toHaveCount(0);
  expect((await guest.request.get(media)).status()).toBe(404);
  await guest.goto(property);
  await expect(guest.getByRole("heading", { name: "This page is unavailable." })).toBeVisible();
  await guest.goto("/");
  await expect(featuredTitle).toHaveCount(0);
  await guest.close();
});
