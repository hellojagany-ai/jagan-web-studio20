export const agencyName = process.env.NEXT_PUBLIC_AGENCY_NAME || "Jagan Web Studio";
export const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917670992687";
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hellojagany@gmail.com";

export const services = [
  ["01", "Business landing pages", "High-converting pages that turn visitors into enquiries.", "LayoutTemplate"],
  ["02", "Small business websites", "A polished online home for your local business.", "Store"],
  ["03", "Shop & retail websites", "Showcase products and make it easy for customers to order.", "ShoppingBag"],
  ["04", "Restaurant websites", "Menus, table enquiries and WhatsApp ordering in one place.", "Utensils"],
  ["05", "Tuition & coaching", "Courses, faculty profiles and admission enquiry forms.", "GraduationCap"],
  ["06", "Events & weddings", "Beautiful event pages, galleries and booking enquiries.", "CalendarDays"],
  ["07", "E-book & digital stores", "Present digital products with clear product pages.", "BookOpen"],
  ["08", "Portfolio websites", "A memorable personal brand and work showcase.", "BriefcaseBusiness"],
  ["09", "Product showcase pages", "Focused product storytelling with strong calls to action.", "Package"],
  ["10", "Lead generation websites", "Landing pages built around a clear enquiry journey.", "Target"]
] as const;

export const demos = [
  { id:"restaurant", no:"01", type:"HOSPITALITY", title:"Saffron & Stone", desc:"A refined restaurant experience with menu highlights and table enquiries.", image:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85", tags:["Menu showcase","Table enquiry","WhatsApp orders"], tone:"warm" },
  { id:"education", no:"02", type:"EDUCATION", title:"BrightPath Academy", desc:"A confident digital presence for tuition centres and coaching institutes.", image:"https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=85", tags:["Course details","Faculty profiles","Admission form"], tone:"blue" },
  { id:"fashion", no:"03", type:"E-COMMERCE", title:"MONO Studio", desc:"A clean fashion storefront with product-led visual storytelling.", image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85", tags:["Product gallery","Cart concept","Order enquiry"], tone:"dark" },
  { id:"events", no:"04", type:"EVENTS", title:"The Ivory Edit", desc:"An elegant event and wedding website with packages and galleries.", image:"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85", tags:["Event gallery","Packages","Booking form"], tone:"rose" },
  { id:"ebooks", no:"05", type:"DIGITAL PRODUCTS", title:"Readwise Library", desc:"A focused digital catalogue for e-books, guides and downloadable products.", image:"https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=85", tags:["E-book covers","Product pages","Purchase CTA"], tone:"violet" },
  { id:"local", no:"06", type:"LOCAL BUSINESS", title:"UrbanNest Living", desc:"A practical, premium website for a local shop or service provider.", image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85", tags:["Services","Location section","Contact details"], tone:"green" }
] as const;

export const plans = [
 { name:"LANDING PAGE", price:"₹1,999", suffix:"", desc:"A focused one-page website to introduce your business.", items:["One-page professional design","Mobile responsive","WhatsApp button","Contact form","Basic SEO"], featured:false },
 { name:"SMALL BUSINESS", price:"₹3,999", suffix:"", desc:"A complete online presence for your local business.", items:["Up to 5 pages","Home, About, Services, Gallery, Contact","WhatsApp integration","Contact form","Google Maps integration","Basic SEO"], featured:false },
 { name:"PREMIUM BUSINESS", price:"₹6,999", suffix:"", desc:"A premium website built to showcase and grow your brand.", items:["Up to 10 pages","Premium UI/UX","Advanced animations","Lead generation forms","WhatsApp integration","SEO setup","Google Maps"], featured:true },
 { name:"E-COMMERCE", price:"₹14,999", suffix:"", desc:"A complete online store experience for your products.", items:["Product catalogue","Shopping cart","Customer login","Order management","Payment gateway integration","Admin dashboard"], featured:false },
 { name:"MULTI-VENDOR", price:"₹29,999+", suffix:"", desc:"A marketplace platform for multiple independent sellers.", items:["Multiple seller registration","Seller dashboard","Product management","Customer accounts","Order management","Commission management","Admin dashboard"], featured:false },
 { name:"DIGITAL E-BOOK", price:"₹5,999", suffix:"", desc:"A digital storefront for e-books and downloadable products.", items:["Digital product showcase","E-book product pages","Purchase integration","Download access","Admin management"], featured:false }
] as const;
