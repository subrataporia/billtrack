import type { LegalDoc } from "./index";

// Content from https://billtrack.co.in/shipping-policy (copied 2026-12-23).
// Sanitised HTML: only headings, paragraphs, lists, bold/italic and links.
// toc = the h3 headings, shown as the modal's contents sidebar.
const doc: LegalDoc = {
  title: "Shipping Policy",
  toc: [
    {
      "id": "legal-shipping-policy-1",
      "text": "Delivery of Software"
    },
    {
      "id": "legal-shipping-policy-2",
      "text": "Delivery Timeframe"
    },
    {
      "id": "legal-shipping-policy-3",
      "text": "Subscription or License Keys"
    },
    {
      "id": "legal-shipping-policy-4",
      "text": "Shipping of Physical Items (If Applicable)"
    },
    {
      "id": "legal-shipping-policy-5",
      "text": "Order Tracking"
    },
    {
      "id": "legal-shipping-policy-6",
      "text": "Shipping Restrictions"
    },
    {
      "id": "legal-shipping-policy-7",
      "text": "Lost or Damaged Items"
    },
    {
      "id": "legal-shipping-policy-8",
      "text": "Support"
    }
  ],
  html: "<p>At <a href=\"https://www.turaingrp.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Turain Software Pvt. Ltd</a>, we aim to be providing, an uninterrupted and smooth delivery workflow for everyone using our GST billing software, BillTrack. This Shipping Policy describes the conditions and process for delivering our software and associated services.</p><h3 id=\"legal-shipping-policy-1\">Delivery of Software</h3><p>BillTrack is a cloud-based software platform. Upon successful registration or purchase of the software, users will be entitled to use the software through:</p><ul><li><b>Online Access:</b> Users can log in to the BillTrack platform through their web browser or mobile app using their registered credentials.</li><li><b>Download Links:</b> Where applicable, a download link to the BillTrack iOS or desktop application will be sent via email or directly on our website.</li></ul><h3 id=\"legal-shipping-policy-2\">Delivery Timeframe</h3><p>BillTrack software typically gets access delivered right after registration or subscription has been completed. Technically, in case of delays, if the technical reasons are experienced, the user will be promptly notified and resolved immediately.</p><h3 id=\"legal-shipping-policy-3\">Subscription or License Keys</h3><p>For premium features or paid subscriptions, license keys or activation details will be sent to the registered email address upon payment confirmation. Please verify the given email address to prevent a delay in receiving this data.</p><h3 id=\"legal-shipping-policy-4\">Shipping of Physical Items (If Applicable)</h3><p>If physical items (e.g., promotional handouts, business cards, or others that accompany the subscription) are packaged with your plan, they will be shipped to the address provided in checkout.</p><ul><li><b>Shipping Method:</b> Standard shipping via reliable courier services.</li><li><b>Delivery Time:</b> Typically within 7–10 business days for domestic orders. International orders may take longer depending on the destination and customs clearance.</li><li><b>Shipping Charges:</b> Where applicable, shipping costs will be shown at the time of checkout.</li></ul><h3 id=\"legal-shipping-policy-5\">Order Tracking</h3><p>In terms of physical shipments, a tracking number will be issued to the user to review the delivery status.</p><h3 id=\"legal-shipping-policy-6\">Shipping Restrictions</h3><p>At present, we make delivery of physical goods in the form only to areas covered by our shipping partners. When your location is not included we will notify you at the point of sale.</p><h3 id=\"legal-shipping-policy-7\">Lost or Damaged Items</h3><p>In the unlikely event of a lost or damaged physical shipment, please contact our support team at Email ID or (Phone Number) within 7 days of the expected delivery date.</p><h3 id=\"legal-shipping-policy-8\">Support</h3><p>If you encounter any issues accessing your software or receiving physical items, please reach out to our customer support team for assistance.</p><p>Thank you for choosing BillTrack. We are committed to providing reliable and efficient service.</p>",
};

export default doc;
