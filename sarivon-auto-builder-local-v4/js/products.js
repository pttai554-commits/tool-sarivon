/* Sarivon Auto Builder v4 — product data (topics, tones, pages, policy copy) */
window.SARIVON_DATA = (function () {
  var TONES = [
    { id: 'blush',    name: 'Blush Pink',  primary: '#C06A78', secondary: '#E8A8B4', accent: '#9E4A5E', bg: '#FDF7F4', text: '#3A2A2E' },
    { id: 'burgundy', name: 'Burgundy',    primary: '#6B1F2A', secondary: '#8A2F3D', accent: '#D9A441', bg: '#FBF6F1', text: '#2E211A' },
    { id: 'emerald',  name: 'Emerald',     primary: '#0F3D2E', secondary: '#1B5C45', accent: '#D4AF37', bg: '#F7F9F4', text: '#1E2A24' },
    { id: 'navy',     name: 'Navy',        primary: '#1B2A4A', secondary: '#2E4A7A', accent: '#D9A441', bg: '#F7F8FA', text: '#1A1E28' },
    { id: 'terracotta', name: 'Terracotta', primary: '#B4502A', secondary: '#7A3B22', accent: '#E9A23B', bg: '#FFF6EC', text: '#2E211A' },
    { id: 'sage',     name: 'Sage Green',  primary: '#6F8261', secondary: '#8A9A5B', accent: '#A67C52', bg: '#FAF7F0', text: '#2B2F24' }
  ];

  var TOPICS = {
    Skirts: {
      label: 'Skirts', tagline: 'Skirts that move with your story.',
      hero: 'Skirts, Made to Move.',
      intro: 'Flowing A-line skirts, pleated midi skirts and everyday denim skirts — cut for comfort, made to be worn again and again.',
      materials: 'Soft cotton blends, flowing viscose, pleated polyester that holds its shape, and breathable linen blends for warm days. Every fabric is pre-washed so the fit you try on is the fit you keep.',
      sizes: 'XS–3XL. Waist 24–44 in. Lengths: Mini 16 in, Midi 28 in, Maxi 38 in. The size guide on every product page lists waist, hip and length in inches and centimetres.',
      care: 'Machine wash cold on a gentle cycle, wash inside out, hang to dry or tumble dry low. Do not bleach. Cool iron on the reverse side. Pleated styles keep their pleats best when hung, not folded.',
      collection: [
        { name: 'Everyday A-Line Skirt', price: '$34.94', detail: 'Soft cotton blend, knee length, side pockets.' },
        { name: 'Pleated Midi Skirt', price: '$39.94', detail: 'Knife pleats that hold their shape all day.' },
        { name: 'Floral Wrap Skirt', price: '$36.94', detail: 'Adjustable wrap waist, midi length.' },
        { name: 'Denim Mini Skirt', price: '$32.94', detail: 'Stretch denim, classic five-pocket cut.' },
        { name: 'Linen Maxi Skirt', price: '$44.94', detail: 'Breathable linen blend, tiered hem.' },
        { name: 'Satin Slip Skirt', price: '$38.94', detail: 'Smooth satin, bias cut, elastic waist.' }
      ]
    },
    Dresses: {
      label: 'Dresses', tagline: 'Dresses that move with your story.',
      hero: 'Dresses, Worn Beautifully.',
      intro: 'Everyday dresses, evening dresses and summer dresses — soft fabrics, flattering cuts and pockets wherever we can fit them.',
      materials: 'Jersey, chiffon, cotton poplin and soft crepe. Linings are breathable and never scratchy. Prints are printed on the fabric, not ironed on, so they survive the wash.',
      sizes: 'XS–3XL. Bust 32–48 in, waist 24–44 in. Lengths: Mini, Midi and Maxi on most styles. Petite and tall lengths are listed where available.',
      care: 'Machine wash cold, gentle cycle. Hang to dry. Cool iron. Chiffon and evening styles: dry clean recommended. Zip dresses closed before washing to protect the zip.',
      collection: [
        { name: 'Everyday Midi Dress', price: '$49.94', detail: 'Soft jersey, pockets, midi length.' },
        { name: 'Floral Summer Dress', price: '$44.94', detail: 'Light cotton poplin, smocked bodice.' },
        { name: 'Evening Maxi Dress', price: '$69.94', detail: 'Flowing chiffon, lined, back zip.' },
        { name: 'Shirt Dress', price: '$54.94', detail: 'Classic collar, belted waist, pockets.' },
        { name: 'Knit Sweater Dress', price: '$59.94', detail: 'Cosy knit, ribbed cuffs, knee length.' },
        { name: 'Tiered Sundress', price: '$42.94', detail: 'Tiered skirt, adjustable straps.' }
      ]
    },
    Jewelry: {
      label: 'Jewelry', tagline: 'Small pieces, worn every day.',
      hero: 'Jewelry, Made to Be Worn.',
      intro: 'Necklaces, earrings, bracelets and rings in gold, silver and rose gold — hypoallergenic, tarnish-resistant and made for everyday wear.',
      materials: '14k gold-plated stainless steel, 925 sterling silver, cubic zirconia and freshwater pearls. Nickel-free and hypoallergenic. Plating is 1 micron thick for a longer-lasting shine.',
      sizes: 'Necklaces 16 in + 2 in extender. Bracelets 6.5 in + 1 in extender. Rings US 5–10, half sizes available. Earrings are lightweight: under 4 g per pair.',
      care: 'Keep dry, avoid perfume and lotions, wipe with a soft cloth after wearing, and store in the pouch provided. Do not shower or swim while wearing plated pieces.',
      collection: [
        { name: 'Gold Layered Necklace', price: '$29.94', detail: '14k gold-plated, 16 in + extender.' },
        { name: 'Pearl Stud Earrings', price: '$24.94', detail: 'Freshwater pearls, sterling silver posts.' },
        { name: 'Tennis Bracelet', price: '$34.94', detail: 'Cubic zirconia, secure box clasp.' },
        { name: 'Signet Ring', price: '$27.94', detail: 'Gold-plated steel, US 5–10.' },
        { name: 'Charm Pendant', price: '$26.94', detail: 'Engravable charm on a fine chain.' },
        { name: 'Hoop Earrings', price: '$22.94', detail: 'Lightweight hoops, hypoallergenic.' }
      ]
    },
    Bags: {
      label: 'Bags', tagline: 'Carry the moment, beautifully.',
      hero: 'Bags, Built for Every Day.',
      intro: 'Totes, crossbody bags, shoulder bags and handbags in smooth vegan leather and sturdy canvas — with pockets that actually fit your life.',
      materials: 'Premium vegan leather (PU, water-resistant), cotton canvas with leather trim, and recycled polyester lining. Hardware is gold-tone, rust-resistant zinc alloy. Stitching is reinforced at every handle and strap join.',
      sizes: 'Tote 15 x 12 x 5 in, fits a 13 in laptop. Crossbody 9 x 7 x 3 in. Shoulder bag 11 x 8 x 4 in. Every listing shows interior pockets, strap drop and weight.',
      care: 'Wipe clean with a damp cloth, air dry, do not machine wash. Condition vegan leather every few months. Store stuffed with tissue in the dust bag provided, away from direct sun.',
      collection: [
        { name: 'Everyday Tote Bag', price: '$59.94', detail: 'Fits a 13 in laptop, inner zip pocket.' },
        { name: 'Crossbody Bag', price: '$49.94', detail: 'Adjustable strap, two zip pockets.' },
        { name: 'Leather Shoulder Bag', price: '$69.94', detail: 'Vegan leather, magnetic closure.' },
        { name: 'Canvas Shopper', price: '$39.94', detail: 'Sturdy canvas, leather handles.' },
        { name: 'Mini Handbag', price: '$44.94', detail: 'Top handle, detachable strap.' },
        { name: 'Weekender Bag', price: '$79.94', detail: 'Overnight size, shoe pocket.' }
      ]
    }
  };

  var PAGES = [
    { slug: 'home', file: 'index.html', title: 'Home', path: '/' },
    { slug: 'about', file: 'about-us.html', title: 'About Us', path: '/pages/about-us' },
    { slug: 'contact', file: 'contact-us.html', title: 'Contact Us', path: '/pages/contact-us' },
    { slug: 'faqs', file: 'faqs.html', title: 'FAQs', path: '/pages/faqs' },
    { slug: 'shipping', file: 'shipping-policy.html', title: 'Shipping Policy', path: '/pages/shipping-policy' },
    { slug: 'return', file: 'return-refund-policy.html', title: 'Return & Refund Policy', path: '/pages/return-refund-policy' },
    { slug: 'privacy', file: 'privacy-policy.html', title: 'Privacy Policy', path: '/pages/privacy-policy' },
    { slug: 'terms', file: 'terms-of-service.html', title: 'Terms of Service', path: '/pages/terms-of-service' },
    { slug: 'cookie', file: 'cookie-policy.html', title: 'Cookie Policy', path: '/pages/cookie-policy' },
    { slug: 'payment', file: 'payment-policy.html', title: 'Payment Policy', path: '/pages/payment-policy' },
    { slug: 'cancellation', file: 'cancellation-order-changes.html', title: 'Cancellation & Order Changes', path: '/pages/cancellation-order-changes' },
    { slug: 'dmca', file: 'dmca.html', title: 'DMCA', path: '/pages/dmca' },
    { slug: 'ip', file: 'intellectual-property.html', title: 'Intellectual Property', path: '/pages/intellectual-property' },
    { slug: 'accessibility', file: 'accessibility.html', title: 'Accessibility', path: '/pages/accessibility' },
    { slug: 'do-not-sell', file: 'do-not-sell.html', title: 'Do Not Sell My Personal Information', path: '/pages/do-not-sell' }
  ];

  var PHOTOS = [
    { id: 'hero', url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80&auto=format&fit=crop', alt: 'Shop collection' },
    { id: 'story', url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&q=80&auto=format&fit=crop', alt: 'Our story' },
    { id: 'detail1', url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80&auto=format&fit=crop', alt: 'Product detail' },
    { id: 'detail2', url: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80&auto=format&fit=crop', alt: 'Product detail' },
    { id: 'detail3', url: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=80&auto=format&fit=crop', alt: 'Product detail' },
    { id: 'detail4', url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80&auto=format&fit=crop', alt: 'Product detail' }
  ];

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* Long, product-specific policy body. Returns HTML sections for one page. */
  function policyBody(topicKey, slug, shop) {
    var t = TOPICS[topicKey];
    var email = 'support@' + shop.domain;
    var contact = '<p><strong>Company:</strong> ' + esc(shop.name) + '<br><strong>Email:</strong> ' + esc(email) + '<br><strong>Address:</strong> ' + esc(shop.address || '[address]') + '<br><strong>Support hours:</strong> Monday – Saturday, 8:00 AM – 7:00 PM (EST)<br><strong>Shipping:</strong> flat $6.99 &nbsp;·&nbsp; <strong>Returns:</strong> 30 days</p>';
    var spec = '<h2>How this applies to our ' + esc(t.label.toLowerCase()) + '</h2><p><strong>Materials.</strong> ' + esc(t.materials) + '</p><p><strong>Sizes.</strong> ' + esc(t.sizes) + '</p><p><strong>Care.</strong> ' + esc(t.care) + '</p>';
    var common = {
      about: '<h2>Our story</h2><p>' + esc(shop.name) + ' started with a simple idea: beautiful ' + esc(t.label.toLowerCase()) + ' should be easy to buy, easy to wear and easy to love. ' + esc(t.intro) + '</p><h2>What we make</h2><p>Every piece is chosen by hand, checked before it ships, and made to be worn — not kept in a drawer. ' + esc(t.materials) + '</p><h2>How we work</h2><p>We keep our range small on purpose. Fewer styles, better fabrics, honest prices, and a size range that actually fits real people: ' + esc(t.sizes) + '</p><h2>Our promise</h2><p>If something is not right, tell us. Flat $6.99 shipping, 30-day returns, and a real person answering at ' + esc(email) + ' Monday to Saturday, 8:00 AM – 7:00 PM (EST).</p>',
      contact: '<h2>Talk to a real person</h2><p>Questions about sizing, an order, a return or a gift? Write to us — we answer every message ourselves, usually within one business day.</p>' + contact + '<h2>Before you write</h2><p>Include your order number if you have one, and the product name and size. For sizing help, tell us your usual size and we will suggest the best fit from: ' + esc(t.sizes) + '</p>',
      faqs: '<h2>Ordering</h2><p><strong>How long does my order take?</strong> Handling is 5–10 business days, then transit is 15–20 business days. Shipping is a flat $6.99.</p><p><strong>Can I change my order?</strong> Yes, within 24 hours of ordering — see Cancellation &amp; Order Changes.</p><h2>Sizing &amp; fit</h2><p>' + esc(t.sizes) + '</p><h2>Materials &amp; care</h2><p>' + esc(t.materials) + ' ' + esc(t.care) + '</p><h2>Returns</h2><p>30-day returns. Items must be unworn, unwashed and in original packaging. Refunds are issued within 10 business days of us receiving your return.</p>',
      shipping: '<h2>Shipping rates</h2><p>Flat $6.99 on every order, no minimum. We ship to the US only.</p><h2>Handling &amp; transit</h2><p>Handling: 5–10 business days. Transit: 15–20 business days. Orders placed after 5:00 PM (EST), Monday–Friday, are processed the next business day.</p><h2>Carriers &amp; tracking</h2><p>USPS, UPS and FedEx. Your tracking number is emailed to ' + esc(email) + ' — the address on your order — as soon as your parcel leaves us.</p><h2>Delays</h2><p>Weather, holidays and carrier delays can add days. If your order has not arrived after 20 business days in transit, contact us and we will trace it.</p>',
      return: '<h2>30-day returns</h2><p>You have 30 days from delivery to return an item for a refund or exchange. Items must be unworn, unwashed, undamaged and in original packaging. For hygiene reasons, earrings and swimwear are final sale unless faulty.</p><h2>How to return</h2><p>Email ' + esc(email) + ' with your order number. We will send a return label and instructions within one business day.</p><h2>Refunds</h2><p>Refunds go to your original payment method within 10 business days of us receiving the return. Shipping ($6.99) is not refunded unless the item arrived faulty or wrong. There is no restocking fee.</p><h2>Faulty or wrong items</h2><p>Photograph the fault, email us within 30 days, and we will replace it or refund you in full — including shipping. ' + esc(t.care) + ' — damage from incorrect care is not covered.</p>',
      privacy: '<h2>What we collect</h2><p>Your name, email, shipping address and order details — only what we need to take, make and deliver your order, and to answer you when you write to us.</p><h2>How we use it</h2><p>To process payments, ship orders, prevent fraud and send order updates. We never sell your personal information.</p><h2>Payments</h2><p>Payments are processed by PayPal, Stripe and Airwallex. We never see or store your full card number.</p><h2>Your rights</h2><p>Ask us for a copy, correction or deletion of your data at ' + esc(email) + '. California residents: see Do Not Sell My Personal Information.</p>',
      terms: '<h2>Using this store</h2><p>By ordering from ' + esc(shop.name) + ' you agree to these terms. Prices are in USD and include no hidden fees beyond flat $6.99 shipping.</p><h2>Products</h2><p>Colours may vary slightly by screen. ' + esc(t.materials) + ' Sizes are as listed: ' + esc(t.sizes) + '</p><h2>Orders</h2><p>We may cancel an order if a product is out of stock or a payment cannot be verified. You will be refunded in full if that happens.</p>',
      cookie: '<h2>What cookies do here</h2><p>Strictly necessary cookies keep your cart and checkout working. Analytics cookies help us see which pages people use. Marketing cookies are only set if you accept them.</p><h2>Your choice</h2><p>Accept, reject or change your cookie settings in your browser at any time. Blocking necessary cookies may stop checkout from working.</p>',
      payment: '<h2>Accepted payments</h2><p>PayPal, Stripe, Airwallex, Visa and Mastercard. All payments are in USD and processed over an encrypted connection.</p><h2>When you are charged</h2><p>Your payment is taken when you place the order. If an item is out of stock we cancel it and refund you in full.</p><h2>Failed payments</h2><p>If a payment fails, check your card details or try PayPal. We never store your full card number.</p>',
      cancellation: '<h2>Change or cancel within 24 hours</h2><p>Email ' + esc(email) + ' within 24 hours of ordering to change a size, colour, address or to cancel. After 24 hours your order may already be in production and we may not be able to change it.</p><h2>After dispatch</h2><p>Once shipped, use the 30-day return process instead. Return shipping is the customer\'s responsibility unless the item is faulty or wrong.</p>',
      dmca: '<h2>DMCA notices</h2><p>If you believe content on this store infringes your copyright, send a DMCA notice to ' + esc(email) + ' with: the work infringed, the URL of the infringing material, your contact details, a good-faith statement, and your signature.</p><h2>Our response</h2><p>We review DMCA notices within 48 business hours and remove or disable access to material we find infringing, and notify the poster.</p>',
      ip: '<h2>Our intellectual property</h2><p>All designs, photographs, text and logos on this store belong to ' + esc(shop.name) + ' or its licensors. Do not copy, reproduce or sell them without written permission.</p><h2>Your uploads</h2><p>If you upload a photo for a personalised product, you confirm you own the rights to it and it does not infringe anyone else\'s rights.</p>',
      accessibility: '<h2>Our commitment</h2><p>We aim to make this store usable by everyone: clear text, keyboard navigation, alt text on product images, and good colour contrast.</p><h2>Need help?</h2><p>If you have trouble using this store, email ' + esc(email) + ' or call during support hours (Monday – Saturday, 8:00 AM – 7:00 PM EST) and we will help you order by email.</p>',
      'do-not-sell': '<h2>We do not sell your personal information</h2><p>' + esc(shop.name) + ' does not sell personal information. We share data only with the payment, shipping and fraud-prevention providers needed to fulfil your order.</p><h2>Opt out</h2><p>To opt out of any future sale or sharing, email ' + esc(email) + ' with the subject “Do Not Sell My Info”. We will confirm within 10 business days.</p>'
    };
    var body = common[slug] || '';
    return body + spec + '<h2>Contact us about this page</h2>' + contact;
  }

  return { TONES: TONES, TOPICS: TOPICS, PAGES: PAGES, PHOTOS: PHOTOS, esc: esc, policyBody: policyBody };
})();
