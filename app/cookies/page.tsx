import { LegalPage } from "@/components/legal";

export const metadata = { title: "Cookies" };

export default function CookiesPage() {
  return (
    <LegalPage title="Cookies">
      <p>
        Meridian uses a cookie only for the staff sign-in, and only after a password is entered. It is an httpOnly
        cookie that lasts twelve hours.
      </p>
      <p>
        Demonstration bookings are stored in the browser&apos;s local storage under the key meridian.bookings.v1, on the
        device where the booking was made. That is not an advertising cookie. You can clear it in the browser.
      </p>
      <p>
        Visits are counted with Vercel Web Analytics, which uses no cookies and does not identify you: it records the
        page visited, the site you came from, and broad details such as country, browser and device type. Staff pages
        are not counted. There is no advertising tag.
      </p>
    </LegalPage>
  );
}
