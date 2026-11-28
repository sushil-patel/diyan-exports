-- ----- Categories -----
INSERT INTO category (category_id, name, slug, url, created_at, created_by, modified_at, modified_by) VALUES
(1, 'Spices', 'spices', 'images/spices.jpg', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(2, 'Oil Seeds', 'oil-seeds', 'images/oilseeds.png', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(3, 'Powdered Spices', 'powdered-spices', 'images/powder.png', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(4, 'Herbs', 'herbs', 'images/herbs.png', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(5, 'Pulses & Grains', 'pulses-grains', 'images/pulses.png', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(6, 'Feeds', 'feeds', 'images/feeds.png', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(7, 'Cotton & Cotton Yarn', 'cotton-cotton-yarn', 'images/cottonyan.png', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(8, 'Guar & Guar Gum', 'guar-guar-gum', 'images/guar.png', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER')
ON CONFLICT (category_id) DO NOTHING;

-- ----- Products -----
INSERT INTO product (
    product_id, category_id, name, slug, description, botanical_name, family_name,
    commercial_part, origin_and_distribution, uses, image_url, specifications,
    created_at, created_by, modified_at, modified_by
) VALUES
(1, 1, 'CUMIN SEEDS', 'cumin-seeds', 'Cumin seeds are the seeds of cuminum cyminum, which belongs to the parsley family. It is pale green in color and elliptical in shape with deep furrows.', 'Cuminum cyminum L.', 'Apiaceae', 'Fruit', 'Cumin is indigenous to Northern Egypt, Syria, the Mediterranean region, Iran and India.', 'Used as a condiment, ingredient in curry powders, seasonings.', 'images/cumin-seeds.jpg', '{"Purity": "99% Min", "Admixture": "1% Max", "Moisture": "9% Max"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(2, 1, 'FENNEL SEEDS', 'fennel-seeds', 'Fennel Seeds are effective for digestive problems.', '', 'Apiaceae', 'Seed', 'Native to the Mediterranean, now found worldwide.', 'Used in cooking as an anise-flavored spice.', 'images/fennel-seeds.jpg', '{"Purity": "99% Min", "Moisture": "10% Max", "Admixture": "1% Max"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(3, 1, 'RED CHILLIES', 'red-chillies', 'Fine quality red chilli, famous for aroma and rich red colour.', 'Capsicum annum L.', 'Solanaceae', 'Fruit', 'Grown in selected regions across India.', 'Used in different cuisines to make food more delicious.', 'images/red-chillies.jpg', '{"Type": "S-4 / 334 / Mundu", "Moisture": "12% Max", "Admixture": "1% Max"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(4, 1, 'CORIANDER SEEDS', 'coriander-seeds', 'Among the first spices used by mankind.', 'Coriandrum sativum L.', 'Apiaceae', 'Leaf and seed', 'Native of Mediterranean, commercially produced in India, Morocco, Russia.', 'Used as a condiment in foods, beverages, marinades.', 'images/coriander-seeds.jpg', '{"Purity": "99% Min", "Split seeds": "5% Max", "Moisture": "9% Max"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(5, 1, 'FENUGREEK SEEDS', 'fenugreek-seeds', 'Dried ripe seed of trigonella foenumgraecum.', 'Trigonella foenum-graecum L.', 'Fabaceae', 'Fruit', 'Native of South Eastern Europe and West Asia, now cultivated in India.', 'Used as a spice and for medicinal properties.', 'images/fenugreek-seeds.jpg', '{"Purity": "99% Min", "Moisture": "10% Max", "Admixture": "1% Max"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(6, 1, 'DILL SEEDS', 'dill-seeds', 'Dried fruit of the herb anethum graveolens.', 'Anethum graveolens L.', 'Apiaceae', 'Fruit', 'European Dill is indigenous to Europe and cultivated worldwide.', 'Both seeds and leaves valued as spice.', 'images/dill-seeds.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(7, 1, 'BLACK PEPPER', 'black-pepper', 'Dried mature berries of Piper Nigrum grown in South India.', 'Piper nigrum Linn', 'Piperaceae', '', 'South India.', 'Used as a condiment and spice.', 'images/black-pepper.jpg', '{"Moisture": "12% Max", "Purity": "99% Min", "Pinheads": "1% Max"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(8, 1, 'TURMERIC', 'turmeric', 'Tuberous rhizome with rough segmented skin.', 'Curcuma longa L.', 'Zingiberaceae', 'Rhizome', 'Tropical crop cultivated from sea level to 1200 meter MSL.', 'Used as a mild digestive, antiseptic, and cosmetic.', 'images/turmeric.jpg', '{"Type": "Finger / Bulb", "Curcumin value": "2% - 5%"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(9, 2, 'BLACK MUSTARD SEEDS', 'black-mustard-seeds', 'Black mustard plant seed and oil.', '', '', '', 'Black seeds are exceedingly pungent.', 'Used in Indian cooking, especially Bengali and Southern Asian.', 'images/black-mustard-seeds.jpg', '{"Purity": "99% Min", "Moisture": "9% Max"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(10, 2, 'GROUND NUTS', 'ground-nuts', 'Export of ground nut bold quality with assorted counts.', '', '', '', '', 'Used in forming anti aging drugs, peanut butter, snack.', 'images/ground-nuts.jpg', '{"Type": "Bold / Java", "Counts": "40/50, 50/60, 60/70"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(11, 2, 'SESAME SEEDS', 'sesame-seeds', 'Different grades of Hulled sesame seed with purity 99.98%.', '', '', '', '', 'Rich in vitamins and minerals.', 'images/sesame-seeds.jpg', '{"Purity": "99.98% Min", "Salmonella": "Absent", "FFA": "< 2%"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(12, 2, 'BLACK SESAME SEEDS', 'black-sesame-seeds', 'Black sesame seeds (Sesamum Indicum L).', '', '', '', '', 'Contain about 60% more calcium than hulled sesame seeds.', 'images/black-sesame-seeds.jpg', '{"Latin name": "Sesamum Indicum L"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(13, 2, 'CASTOR SEEDS', 'castor-seeds', 'Castor is a small annual plant.', 'Ricinus Communis', '', '', '', 'Castor oil used in local medicines as a laxative.', 'images/castor-seeds.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(14, 2, 'YELLOW MUSTARD SEEDS', 'yellow-mustard-seeds', 'Small seeds of various mustard plants.', '', '', '', '', 'Yellow mustard powder and seeds.', 'images/yellow-mustard-seeds.jpg', '{"Purity": "99% Min", "Moisture": "9% Max"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(15, 2, 'WATERMELON SEEDS', 'watermelon-seeds', 'Watermelon seeds loaded with nutrients.', '', '', '', 'Annual plant with long trailing stems.', 'Rich source of calories, about 600 calories per 100 grams.', 'images/watermelon-seeds.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(16, 3, 'RED CHILLI POWDER', 'red-chilli-powder', 'Chili powder widely used in soups, stews, and chilies.', 'Capsicum annum L.', 'Solanaceae', '', '', 'Rich in minerals like potassium, phosphorus, calcium, iron.', 'images/red-chilli-powder.jpg', '{"Type": "S-4 / 334 / Mundu", "Moisture": "12% Max", "Admixture": "1% Max"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(17, 3, 'CUMIN POWDER', 'cumin-powder', 'Cumin ground into a powder.', 'Cuminum cyminum L.', 'Apiaceae', 'Fruit', 'Indigenous to Northern Egypt, Syria, Mediterranean region, Iran and India.', 'Integral spice in cuisines of Mexico, India and Middle East.', 'images/cumin-powder.jpg', '{"Purity": "99% Min", "Admixture": "1% Max", "Moisture": "9% Max"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(18, 3, 'CORIANDER POWDER', 'coriander-powder', 'Powdered coriander good for digestion.', 'Coriandrum sativum L.', 'Apiaceae', 'Leaf and seed', 'Native of Mediterranean.', 'Taken with water or milk.', 'images/coriander-powder.jpg', '{"Purity": "99% Min", "Split seeds": "5% Max", "Moisture": "9% Max"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(19, 3, 'FENUGREEK POWDER', 'fenugreek-powder', 'Dust form of the spice fenugreek.', 'Trigonella foenum-graecum L.', 'Fabaceae', 'Fruit', 'Cold season crop.', 'Beneficial for diabetic people.', 'images/fenugreek-powder.jpg', '{"Purity": "99% Min", "Moisture": "10% Max", "Admixture": "1% Max"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(20, 3, 'TURMERIC POWDER', 'turmeric-powder', 'Bright yellow powder made by dry grinding of mature turmeric rhizomes.', 'Curcuma longa L.', 'Zingiberaceae', 'Rhizome', 'Native of India.', 'Used in almost all Indian curries.', 'images/turmeric-powder.jpg', '{"Type": "Finger / Bulb", "Curcumin value": "2% - 5%"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(21, 4, 'ISABGOL (PSYLLIUM HUSK)', 'isabgol-psyllium-husk', 'High quality Psyllium Husk.', '', '', '', '', 'Used for water-soluble polymers, colon cleansing.', 'images/isabgol-psyllium-husk.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(22, 4, 'SENNA LEAVES', 'senna-leaves', 'Senna is a powerful cathartic.', '', '', '', '', 'Used in treatment of constipation.', 'images/senna-leaves.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(23, 4, 'HALAM (ASALIA)', 'halam-asalia', 'High quality range of Halam (Asalia).', '', '', '', '', 'Great demand in national and international market.', 'images/halam-asalia.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(24, 4, 'AJWAIN (BISHOP WEED)', 'ajwain-bishop-weed', 'Carom seeds or bishop weed.', '', '', '', '', 'Good digestive aid.', 'images/ajwain-bishop-weed.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(25, 5, 'MASOOR DAL (SPLIT LENTIL)', 'masoor-dal-split-lentil', 'Split lentil without skin, red in colour.', '', '', '', '', 'Rich in proteins and dietary fibre.', 'images/masoor-dal-split-lentil.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(26, 6, 'MILLET', 'millet', 'Small-seeded spices processed hygienically.', '', '', '', '', 'Highly functional group food.', 'images/millet.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(27, 6, 'MAIZE', 'maize', 'White & Yellow maize.', '', '', '', '', 'High nutritional content.', 'images/maize.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(28, 6, 'BARLEY', 'barley', 'Cereal grain with nutlike flavor.', '', '', '', '', 'Reduces risk of many diseases.', 'images/barley.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(29, 7, 'COTTON BALES', 'cotton-bales', 'Cotton packed in bales form.', '', '', '', 'Gujarat (India).', 'Result of Ginning and Pressing Process.', 'images/cotton-bales.jpg', '{"Staple length": "28 mm to 30 mm", "Strength": "27 to 30 gm / tex", "Micronaire": "3.8 to 4.3", "Uniformity Ratio": "83%+", "Elongation": "5.5 to 6.5 %", "Maturity": "72+ %"}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(30, 7, 'COTTON YARN', 'cotton-yarn', 'Comprehensive range of yarns.', '', '', '', '', 'Available as greige, bleached, mercerized.', 'images/cotton-yarn.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(31, 8, 'GUAR SEEDS', 'guar-seeds', 'Gum derived from guar seeds.', '', '', '', '', 'Effective thickeners and stabilizers.', 'images/guar-seeds.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
(32, 8, 'GUAR GUM POWDER', 'guar-gum-powder', 'Tailor made guar gum products.', '', '', '', '', 'Used in textile industries and oil well drilling.', 'images/guar-gum-powder.jpg', '{}'::jsonb, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER')
ON CONFLICT (product_id) DO NOTHING;

-- ----- Company Info -----
INSERT INTO company_info (
    company_info_id, registered_office_address, head_office_address,
    contact_numbers, emails, website, created_at, created_by, modified_at, modified_by
) VALUES (
    1,
    'Poojan complex, G-9, Modhera Rd, Mehsana, Gujarat, India.',
    'Poojan complex, G-9, Modhera Rd, Mehsana, Gujarat, India.',
    '["+91 9904061671", "+91 7016174814"]'::jsonb,
    '["inquiry@diyanexports.com"]'::jsonb,
    'www.diyanexports.com',
    CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'
)
ON CONFLICT (company_info_id) DO NOTHING;

-- ----- Certifications -----
INSERT INTO certification (
    cert_id, name, authority, cert_number, scope, valid_until, details,
    created_at, created_by, modified_at, modified_by
) VALUES
('iso22000', 'ISO 22000:2018', 'Food Safety Management System (FSMS)', 'IN-908271-FS', 'Processing, Cleaning, Sorting, and Exporting of Seeds, Spices, and Agricultural Commodities.', '12-Aug-2028', 'Internationally recognized standard for control of food safety hazards across the export distribution chain.', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('haccp', 'HACCP Certified', 'Hazard Analysis Critical Control Point', 'HP-3091-HA', 'Hygienic processing, grading, sorting, and airtight packing of whole & ground spices.', '24-Oct-2027', 'Ensures critical processing points are continuously monitored to prevent physical, chemical, or biological contamination.', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('spicesboard', 'Spices Board of India', 'Ministry of Commerce & Industry, Govt. of India', 'SB-EXP-2026-882', 'Registered Exporter of Spices and Cardamom derivatives.', '31-Mar-2030', 'Mandatory registration confirming our standing as an official merchant exporter from the Govt. of India.', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('apeda', 'APEDA Member', 'Agricultural & Processed Food Products Export Development Authority', 'AP-REG-0987-AG', 'Export of agricultural commodities, pulses, oil seeds, and non-basmati grains.', '15-Jan-2029', 'Confirms our products comply with national export standards for quality, pest control, and standard packaging.', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('fda', 'FDA Compliant', 'US Food and Drug Administration (Facility Registry)', 'FDA-REG-1092873', 'Processing and export of human food commodities to the United States.', '31-Dec-2027', 'Confirms our facilities comply with USA food manufacturing guidelines and sanitary conditions.', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('halal', 'HALAL Certified', 'Halal India Certification Authority', 'HI-CERT-7736-H', '100% vegetarian agricultural products, spices, and oil seeds.', '09-Jun-2028', 'Guarantees that products are prepared, processed, and packed strictly in accordance with Islamic dietary laws.', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('kosher', 'KOSHER Certified', 'Global Kosher Registries', 'GK-REG-4491-K', 'Pure spices, hulled seeds, and organic herbs.', '20-Sep-2028', 'Verifies the purity of processing systems, confirming zero cross-contamination with non-kosher ingredients.', CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER')
ON CONFLICT (cert_id) DO NOTHING;

-- ----- Features -----
INSERT INTO feature (title, description, icon_name, display_order, created_at, created_by, modified_at, modified_by) VALUES
('Stringent Quality Control', 'Every batch is inspected for Aflatoxin and Sudan dye compliance, verified by Spices Board of India and SGS Labs.', 'ShieldCheck', 1, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('Global Custom Logistics', 'Handling sea-cargo freight and customs clearances to major ports worldwide with precision.', 'Globe', 2, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('Customer-First Blending', 'We customize grinding mesh sizes, packaging weight, labeling, and purity grades to match your specific country laws.', 'HeartHandshake', 3, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('Advanced Processing Hub', 'Cleaned, sorted, and packed using state-of-the-art color sorter and gravity separator systems.', 'Settings', 4, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER')
ON CONFLICT DO NOTHING;

-- ----- Quality Points -----
INSERT INTO quality_point (content, display_order, created_at, created_by, modified_at, modified_by) VALUES
('Products are tested by the Spices Board of India and SGS Labs to ensure international compliance.', 1, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('Aflatoxin levels (4 levels check) and Sudan Dye levels (5 levels check) are strictly verified.', 2, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('Raw materials are stored in dry, temperature-controlled warehouse conditions to prevent pest or mold infestation.', 3, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('Pesticide residue testing is carried out for all organic shipments to ensure zero trace contaminants.', 4, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER'),
('Airtight poly packs and corrugated master carton boxes are used to prevent leakage during sea transit.', 5, CURRENT_TIMESTAMP, 'SYSTEM_USER', CURRENT_TIMESTAMP, 'SYSTEM_USER')
ON CONFLICT DO NOTHING;

-- ----- Sync identity sequences (only for tables with serial/identity PKs) -----
SELECT setval(pg_get_serial_sequence('category', 'category_id'), COALESCE((SELECT MAX(category_id) FROM category), 1), true);
SELECT setval(pg_get_serial_sequence('product', 'product_id'), COALESCE((SELECT MAX(product_id) FROM product), 1), true);
SELECT setval(pg_get_serial_sequence('company_info', 'company_info_id'), COALESCE((SELECT MAX(company_info_id) FROM company_info), 1), true);
SELECT setval(pg_get_serial_sequence('feature', 'feature_id'), COALESCE((SELECT MAX(feature_id) FROM feature), 1), true);
SELECT setval(pg_get_serial_sequence('quality_point', 'quality_point_id'), COALESCE((SELECT MAX(quality_point_id) FROM quality_point), 1), true);
SELECT setval(pg_get_serial_sequence('enquiry', 'enquiry_id'), COALESCE((SELECT MAX(enquiry_id) FROM enquiry), 1), false);