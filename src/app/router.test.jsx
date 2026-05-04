import { fireEvent, render, screen } from "@testing-library/react";
import { within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { ThemeProvider } from "../components/theme/ThemeProvider";
import { routes } from "./router";

function renderRoute(initialEntries) {
  const router = createMemoryRouter(routes, {
    initialEntries,
    future: {
      v7_startTransition: true,
    },
  });

  return render(
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>,
  );
}

test("renders the SmartOps hero tagline on the landing page", () => {
  renderRoute(["/"]);

  expect(screen.getByRole("heading", { name: /^smartops$/i })).toBeInTheDocument();
  expect(
    screen.getByRole("heading", {
      name: /smartops: an ai-driven autonomous framework for resilient cloud-based erp systems on kubernetes/i,
    }),
  ).toBeInTheDocument();
});

test("renders the requested homepage CTAs and research highlights", () => {
  renderRoute(["/"]);

  expect(screen.getAllByRole("link", { name: /view research/i })[0]).toHaveAttribute(
    "href",
    "/publication",
  );
  expect(screen.getAllByRole("link", { name: /explore project scope/i })[0]).toHaveAttribute(
    "href",
    "/project-scope",
  );
  expect(screen.getAllByRole("link", { name: /download paper/i })[0]).toHaveAttribute(
    "href",
    "https://drive.google.com/file/d/1mb25HVSx4_4j-L2hKldxsPpJrmMWd4tC/view?usp=sharing",
  );
  expect(screen.getAllByRole("link", { name: /contact team/i })[0]).toHaveAttribute(
    "href",
    "/contact",
  );

  expect(screen.getByText(/submitted to esmarta 2026/i)).toBeInTheDocument();
  expect(screen.getByText(/mttr improvement: approximately 30-40%/i)).toBeInTheDocument();
  expect(screen.getByText(/ai-driven closed-loop pipeline/i)).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /kubernetes-native remediation/i })).toBeInTheDocument();
  expect(screen.getByText(/4-member research team/i)).toBeInTheDocument();
});

test("renders the SmartOps closed-loop operations narrative", () => {
  renderRoute(["/"]);

  expect(
    screen.getByRole("heading", { name: /detect -> diagnose -> decide -> act -> verify/i }),
  ).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /anomaly detection/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /root cause analysis/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /policy-driven governance/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /automated remediation/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /verification-aware recovery/i })).toBeInTheDocument();
});

test("renders an inner page title through the shared page shell", () => {
  renderRoute(["/project-scope"]);

  expect(
    screen.getByRole("heading", {
      name: /smartops research scope, methodology, and technical foundation/i,
    }),
  ).toBeInTheDocument();
});

test("renders the theme toggle in the shared navigation", () => {
  renderRoute(["/milestones"]);

  expect(screen.getByRole("button", { name: /switch to dark mode/i })).toBeInTheDocument();
});

test("renders footer quick links for key SmartOps destinations", () => {
  renderRoute(["/"]);

  const footer = screen.getByText(/quick links/i).closest("footer");

  expect(within(footer).getByRole("link", { name: /^project scope$/i })).toHaveAttribute(
    "href",
    "/project-scope",
  );
  expect(within(footer).getByRole("link", { name: /^documents$/i })).toHaveAttribute(
    "href",
    "/documents",
  );
  expect(within(footer).getByRole("link", { name: /^presentations$/i })).toHaveAttribute(
    "href",
    "/presentations",
  );
  expect(within(footer).getByRole("link", { name: /^publication$/i })).toHaveAttribute(
    "href",
    "/publication",
  );
});

test("renders the SmartOps project scope sections", () => {
  renderRoute(["/project-scope"]);

  expect(screen.getByRole("heading", { name: /literature survey/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /research gap/i })).toBeInTheDocument();
  expect(screen.getAllByRole("heading", { name: /methodology/i })[1]).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /technologies used/i })).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /detect -> diagnose -> decide -> act -> verify/i }),
  ).toBeInTheDocument();
});

test("renders documents and publication links", () => {
  renderRoute(["/documents"]);

  expect(screen.getByRole("link", { name: /taf/i })).toHaveAttribute(
    "href",
    "https://drive.google.com/file/d/1d6bMIeshfBo-mNIHFXC77mux8bhI5vWT/view?usp=sharing",
  );
  expect(
    screen
      .getAllByRole("link", { name: /research paper/i })
      .some(
        (link) =>
          link.getAttribute("href") ===
          "https://drive.google.com/file/d/1mb25HVSx4_4j-L2hKldxsPpJrmMWd4tC/view?usp=sharing",
      ),
  ).toBe(true);
  expect(screen.getByRole("link", { name: /demo video/i })).toHaveAttribute(
    "href",
    "https://drive.google.com/file/d/1RhbEjPXBFkjwnv4GYP1X4yZclDhz8Fcc/view?usp=sharing",
  );
  expect(screen.getByRole("link", { name: /deployment report/i })).toHaveAttribute(
    "href",
    "https://drive.google.com/file/d/12EYCZ7nvsN5LcKlJI4LcLY138KxXqRTx/view?usp=sharing",
  );
});

test("renders publication status and conference details", () => {
  renderRoute(["/publication"]);

  expect(screen.getAllByText(/submitted to esmarta 2026/i)[0]).toBeInTheDocument();
  expect(
    screen.getByRole("heading", {
      name: /the 6th international conference on emerging smart technologies and applications/i,
    }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /conference website/i })).toHaveAttribute(
    "href",
    "https://esmarta.yostr.org/",
  );
});

test("renders working academic profile links on the about page", () => {
  renderRoute(["/about"]);

  expect(
    screen
      .getAllByRole("link", { name: /^github$/i })
      .some((link) => link.getAttribute("href") === "https://github.com/Vgamaka"),
  ).toBe(true);
  expect(
    screen
      .getAllByRole("link", { name: /^linkedin$/i })
      .some((link) => link.getAttribute("href") === "https://www.linkedin.com/in/vihan-gamaka/"),
  ).toBe(true);
});

test("renders profile images on the about page when image assets exist", () => {
  renderRoute(["/about"]);

  expect(screen.getByRole("img", { name: /p.v.g peiris/i })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /m.d.c.h gunarathne/i })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /e.g.m dissanayake/i })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /k.a.k.m. kulathunga/i })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /mr. jeewaka perera/i })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /ms. thilini jayalath/i })).toBeInTheDocument();
});

test("shows a configuration error when the contact endpoint is missing", () => {
  const previousEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;
  import.meta.env.VITE_CONTACT_FORM_ENDPOINT = "";

  renderRoute(["/contact"]);

  fireEvent.change(screen.getByLabelText(/name/i), { target: { value: "Test User" } });
  fireEvent.change(screen.getByLabelText(/^email$/i), {
    target: { value: "test@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: "Research inquiry" } });
  fireEvent.change(screen.getByLabelText(/message/i), {
    target: { value: "Interested in the SmartOps resilience framework." },
  });

  fireEvent.click(screen.getByRole("button", { name: /send message/i }));

  expect(screen.getByText(/contact form is not configured yet\. please set vite_contact_form_endpoint\./i)).toBeInTheDocument();

  import.meta.env.VITE_CONTACT_FORM_ENDPOINT = previousEndpoint;
});

test("submits the contact form through the configured endpoint", async () => {
  const previousEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;
  const fetchMock = vi.fn().mockResolvedValue({ ok: true });

  import.meta.env.VITE_CONTACT_FORM_ENDPOINT = "https://formspree.io/f/test-form";
  vi.stubGlobal("fetch", fetchMock);

  renderRoute(["/contact"]);

  fireEvent.change(screen.getByLabelText(/name/i), { target: { value: "Test User" } });
  fireEvent.change(screen.getByLabelText(/^email$/i), {
    target: { value: "test@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: "Research inquiry" } });
  fireEvent.change(screen.getByLabelText(/message/i), {
    target: { value: "Interested in the SmartOps resilience framework." },
  });

  fireEvent.click(screen.getByRole("button", { name: /send message/i }));

  expect(await screen.findByText(/message sent successfully/i)).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledWith("https://formspree.io/f/test-form", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: "Test User",
      email: "test@example.com",
      subject: "Research inquiry",
      message: "Interested in the SmartOps resilience framework.",
      _replyto: "test@example.com",
      _subject: "SmartOps Website Contact: Research inquiry",
    }),
  });

  vi.unstubAllGlobals();
  import.meta.env.VITE_CONTACT_FORM_ENDPOINT = previousEndpoint;
});

test("renders completed milestone states for finished deliverables", () => {
  renderRoute(["/milestones"]);

  const researchPaperCard = screen.getByRole("heading", { name: /^research paper$/i }).closest("article");
  const finalReportsCard = screen.getByRole("heading", { name: /^final reports$/i }).closest("article");
  const checklistTwoCard = screen.getByRole("heading", { name: /^check list ii$/i }).closest("article");
  const projectWebsiteCard = screen.getByRole("heading", { name: /^project website$/i }).closest("article");

  expect(within(researchPaperCard).getByText(/^completed$/i)).toBeInTheDocument();
  expect(within(finalReportsCard).getByText(/^completed$/i)).toBeInTheDocument();
  expect(within(checklistTwoCard).getByText(/^completed$/i)).toBeInTheDocument();
  expect(within(projectWebsiteCard).getByText(/^completed$/i)).toBeInTheDocument();
});
