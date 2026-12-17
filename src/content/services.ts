import type { Service } from "./types";

export const services: Service[] = [
  {
    slug: "freight-forwarding",
    title: "Freight Forwarding",
    icon: "plane",
    teaser: "Air, ocean, road and rail freight with customs clearance and door-to-door documentation.",
    heroSub: "Move cargo across borders and across the country on the mode that fits your cost and transit window, with the paperwork handled for you.",
    intro: [
      "Freight forwarding is where most supply chains quietly lose money: the wrong mode, an avoidable demurrage charge, a document rejected at the port. Annantha manages the whole movement as one job (booking, consolidation, customs, carriage and final delivery) so you deal with one coordinator instead of four intermediaries.",
      "We are mode-neutral by design. If sea freight saves you 40% and your stock cover allows it, we will say so. If an urgent line-down situation needs air charter, we will arrange it the same day. The recommendation follows your commercial need, not a carrier commission.",
    ],
    capabilities: [
      "Air freight: express, standard and charter",
      "Ocean freight: FCL, LCL and break-bulk",
      "Road and rail freight across India",
      "Customs clearance and documentation",
      "Cargo insurance arrangement",
      "Multi-modal and consolidated movements",
      "Port handling, CFS and ICD coordination",
      "Door-to-door and door-to-port options",
    ],
    sections: [
      {
        heading: "Mode selection that is actually costed",
        paras: [
          "Every quotation we issue compares the realistic options side by side on landed cost, transit time and risk, rather than returning a single number. For a Jaipur exporter shipping to the Gulf, that might mean weighing an LCL consolidation against a part-charter airfreight slot during peak season.",
          "Where volumes justify it, we consolidate shipments from multiple suppliers into a single container, which typically removes a meaningful share of per-shipment handling cost.",
        ],
      },
      {
        heading: "Documentation handled end to end",
        paras: [
          "Commercial invoice, packing list, bill of lading or airway bill, certificate of origin, e-way bill and the relevant customs filings are prepared and checked before cargo moves. Document errors are the single most common cause of cargo sitting at a port, and they are entirely preventable.",
          "You receive a complete document pack per shipment for your own records and audits.",
        ],
      },
    ],
    specs: [
      ["Modes", "Air, ocean, road, rail and multi-modal"],
      ["Shipment types", "FCL, LCL, break-bulk, consolidated, charter"],
      ["Coverage", "Pan-India, with international origin/destination handling"],
      ["Customs", "Clearance and documentation included"],
      ["Tracking", "Milestone updates from booking to proof of delivery"],
    ],
    faqs: [
      ["Do you handle customs clearance yourself?", "Yes. Customs documentation and clearance are part of the forwarding scope, so you are not left coordinating separately with a CHA."],
      ["Can you consolidate shipments from several of our suppliers?", "We do this routinely. Cargo is collected from each supplier, consolidated at our facility, and moved as a single shipment, which reduces both freight and handling cost."],
      ["What happens if a shipment is delayed at port?", "Your coordinator flags it with the reason and a revised ETA, and we work the exception (re-booking, priority clearance or alternate routing) rather than waiting for you to chase."],
    ],
    industries: ["manufacturing-industrial", "electronics-technology", "oil-gas", "fmcg"],
  },
  {
    slug: "warehousing",
    title: "Warehousing Solutions",
    icon: "warehouse",
    teaser: "Secure short and long-term storage with real inventory discipline and multi-city space.",
    heroSub: "Storage that behaves like a working part of your supply chain, not a room where stock goes missing.",
    intro: [
      "A warehouse is only useful if you can trust the number on the screen. Annantha runs storage with proper inbound checks, location-wise putaway, cycle counts and documented dispatch, so stock on paper matches stock on the floor, and your team stops making decisions on bad data.",
      "We offer both dedicated space for steady volumes and shared, pay-for-what-you-use space for businesses with seasonal peaks. For most growing companies, starting shared and converting to dedicated once volumes stabilise is the cheaper path.",
    ],
    capabilities: [
      "Short-term and long-term storage",
      "Dedicated and shared (multi-client) space",
      "Inbound inspection, GRN and putaway",
      "Location-wise binning and stock accuracy",
      "Pick, pack, labelling and kitting",
      "Cycle counts and periodic physical audits",
      "Order fulfilment and dispatch management",
      "Multi-city storage across our network",
    ],
    sections: [
      {
        heading: "Inventory accuracy as the baseline",
        paras: [
          "Every inbound is checked against the purchase order and counted before it is accepted. Damages and short-receipts are recorded with photographs at the point of receipt, which is the only moment a claim can realistically be won.",
          "Cycle counting runs continuously rather than once a year, so discrepancies surface in days instead of being discovered during an annual stock-take when nobody can reconstruct what happened.",
        ],
      },
      {
        heading: "Value-added handling",
        paras: [
          "Beyond storage, we handle the work that sits between receipt and dispatch: labelling and re-labelling, MRP stickering, kitting and bundling for promotions, quality segregation, and packing to your customer's specification.",
          "For distribution businesses, this removes an entire layer of in-house manpower and the supervision that goes with it.",
        ],
      },
    ],
    specs: [
      ["Space models", "Dedicated, shared or on-demand"],
      ["Storage types", "Ambient, temperature-controlled and bonded (via network)"],
      ["Handling", "GRN, putaway, pick-pack, kitting, labelling, dispatch"],
      ["Stock control", "Location-wise binning with regular cycle counts"],
      ["Reporting", "Stock, ageing and movement reports on an agreed cycle"],
    ],
    faqs: [
      ["What is the minimum space we need to commit to?", "There is no fixed minimum. Shared space is billed on the pallet positions or square feet you actually occupy, which suits businesses whose volumes move with the season."],
      ["Will we be able to see our stock position?", "Yes, you receive stock, ageing and movement reports on an agreed cycle, and we can align the format to whatever your ERP or accounts team already uses."],
      ["Do you handle order fulfilment, or only storage?", "Both. We can run the full cycle from receipt through picking, packing and dispatch, including courier handover for direct-to-customer orders."],
    ],
    industries: ["fmcg", "ecommerce-retail", "pharma-healthcare", "alcobev"],
  },
  {
    slug: "transportation-distribution",
    title: "Transportation & Distribution",
    icon: "truck",
    teaser: "FTL, PTL and last-mile distribution with routing built around delivery windows.",
    heroSub: "Surface movement across India: full loads, part loads and multi-drop distribution, planned to hit the window rather than just the city.",
    intro: [
      "Transportation is the most visible part of logistics and the easiest to get wrong. Annantha operates full truckload, part truckload and multi-drop distribution with routing designed around when your customer needs the goods, not just where they are.",
      "Our fleet access combines contracted vehicles for committed lanes with a vetted partner network for coverage and peak capacity. That mix keeps rates competitive without leaving you without a vehicle on a Monday morning.",
    ],
    capabilities: [
      "Full truckload (FTL) across all major lanes",
      "Part truckload (PTL) and shared loads",
      "Multi-drop city distribution",
      "Last-mile and appointment-based delivery",
      "Milk-run and scheduled route collection",
      "Open and closed body, container and trailer",
      "ODC and over-dimensional movement",
      "GPS-tracked vehicles with milestone updates",
    ],
    sections: [
      {
        heading: "Routing planned, not improvised",
        paras: [
          "Multi-drop routes are sequenced before dispatch using delivery windows, unloading time and realistic road conditions, which is what separates a route that finishes by 4 PM from one that strands the last three drops to the next morning.",
          "For regular distribution we build a fixed route plan with named vehicles and drivers, so your customers see the same crew and your dock knows what to expect.",
        ],
      },
      {
        heading: "Capacity when the market is tight",
        paras: [
          "Vehicle availability tightens predictably: festive season, quarter close, harvest movement. We plan committed capacity on your core lanes ahead of these peaks instead of bidding for trucks on the spot market when rates have already doubled.",
          "Where a lane is genuinely constrained, we tell you early and offer the alternative, rather than confirming a vehicle that does not exist.",
        ],
      },
    ],
    specs: [
      ["Load types", "FTL, PTL, part loads and multi-drop distribution"],
      ["Vehicle options", "Open body, closed container, trailer, reefer, ODC"],
      ["Coverage", "Pan-India trunk routes and intra-city distribution"],
      ["Visibility", "GPS tracking with milestone and exception alerts"],
      ["Proof of delivery", "Digital POD with consignee acknowledgement"],
    ],
    faqs: [
      ["Do you provide dedicated vehicles for regular routes?", "Yes. For steady volumes we place dedicated vehicles on a monthly or annual contract, which gives you guaranteed capacity and a more predictable rate than booking per trip."],
      ["Can you deliver into appointment-based retail docks?", "We handle appointment-based deliveries including modern trade and organised retail docks, where arrival slots and documentation requirements are strict."],
      ["How do we get proof of delivery?", "Digital POD is captured at the consignee and shared with your team, with the physical copy returned alongside as required."],
    ],
    industries: ["fmcg", "ecommerce-retail", "automotive-engineering", "agri-food"],
  },
  {
    slug: "cold-chain",
    title: "Cold Chain Logistics",
    icon: "snowflake",
    teaser: "Temperature-controlled storage and transport with continuous monitoring and audit-ready records.",
    heroSub: "An unbroken temperature chain for pharmaceuticals, food and any product whose value depends on staying cold.",
    intro: [
      "In cold chain, the product either arrived within range or it did not, and if you cannot prove which, regulators and customers will assume the worst. Annantha runs temperature-controlled storage and movement with continuous monitoring, documented excursion handling and records you can hand to an auditor without caveats.",
      "We handle chilled, frozen and controlled-ambient ranges, and we plan for the failure cases: back-up power at the facility, pre-cooled vehicles, contingency routing and defined action when a reading drifts.",
    ],
    capabilities: [
      "Frozen, chilled and controlled-ambient ranges",
      "Reefer vehicles with pre-cooling protocol",
      "Temperature-controlled warehousing",
      "Continuous data-logger monitoring",
      "Excursion alerts and documented response",
      "Insulated packaging and gel-pack solutions",
      "Cold-chain documentation for audit and recall",
      "Last-mile delivery within temperature range",
    ],
    sections: [
      {
        heading: "Monitoring that produces evidence",
        paras: [
          "Data loggers record temperature through storage and transit, and the log travels with the consignment. On delivery you receive the full temperature history for that shipment, not a generic certificate.",
          "Readings outside range trigger an alert to the control desk during the movement, while something can still be done, rather than appearing in a report a week later.",
        ],
      },
      {
        heading: "Planning for the failure cases",
        paras: [
          "Vehicles are pre-cooled before loading, because loading cold product into a warm container undoes the chain in the first twenty minutes. Facilities carry back-up power. Loading bays are managed to keep door-open time short.",
          "Where a route genuinely carries risk (long transit, difficult terrain, unreliable power at destination) we design around it with insulated packaging and staged handover rather than hoping the reefer holds.",
        ],
      },
    ],
    specs: [
      ["Temperature ranges", "Frozen, chilled and controlled-ambient bands"],
      ["Transport", "Reefer vehicles with documented pre-cooling"],
      ["Storage", "Temperature-controlled chambers with back-up power"],
      ["Monitoring", "Continuous data-logger records per consignment"],
      ["Compliance", "Audit-ready temperature documentation and excursion log"],
    ],
    faqs: [
      ["What happens if the temperature goes out of range in transit?", "An alert reaches our control desk, we act on it during the movement, and the excursion is documented with its cause, duration and the action taken, so you can make a proper product decision rather than guessing."],
      ["Do you provide the temperature records with each delivery?", "Yes. The data-logger history for that specific consignment is provided, which is what auditors and quality teams actually require."],
      ["Can you handle small quantities that do not fill a reefer?", "Yes, through validated insulated packaging and gel-pack solutions for smaller consignments, and through shared reefer movements on regular lanes."],
    ],
    industries: ["pharma-healthcare", "agri-food", "fmcg", "alcobev"],
  },
  {
    slug: "specialised-cargo-handling",
    title: "Specialised Cargo Handling",
    icon: "crane",
    teaser: "Oversized, fragile, hazardous and high-value consignments that will not fit a standard load.",
    heroSub: "Cargo that needs a plan before it needs a vehicle: project loads, delicate equipment, regulated goods and anything a general carrier would rather not touch.",
    intro: [
      "Most freight is a pallet in a truck. Specialised cargo is everything else: a machine too wide for a standard body, an instrument that fails on vibration, a drum that carries a hazard class, a consignment whose value makes the route a security question. These do not fail at the driving. They fail at the survey nobody did, the permit nobody applied for and the crane that arrived an hour after the slot closed.",
      "Annantha plans these movements backwards from the unloading point. We survey the site, confirm access, dimensions and lifting arrangements, select the body type and securing method, obtain the permits, and only then schedule the vehicle. The quotation reflects that plan rather than a per-kilometre rate that collapses on the first obstacle.",
    ],
    capabilities: [
      "Over-dimensional and project cargo movement",
      "Fragile and vibration-sensitive equipment",
      "Hazardous and regulated cargo (with correct classification)",
      "High-value consignments with escorted movement",
      "Site survey, route survey and access assessment",
      "Crane, forklift and hydraulic equipment coordination",
      "Custom crating, bracing and lashing",
      "Permits, escorts and statutory clearances",
    ],
    sections: [
      {
        heading: "The survey comes before the quotation",
        paras: [
          "For anything outside standard dimensions we survey both ends before committing to a rate. Gate width, turning radius, floor loading, overhead clearance, lift capacity and the realistic working window at the destination all change the plan, and all of them are cheaper to discover on a survey than on delivery day.",
          "The route is checked the same way: height restrictions, bridge limits, permitted hours and the state boundaries where an over-dimensional permit is required. Where a night movement or a police escort is mandated, it is arranged as part of the job rather than raised as a surprise.",
        ],
      },
      {
        heading: "Packing and securing specified per consignment",
        paras: [
          "Securing is specified for the cargo, not the vehicle. Vibration-sensitive instruments move on shock-absorbing mounts with tilt and impact indicators. Machined surfaces get VCI protection and custom crating. Hazardous goods are classified, labelled and segregated to the applicable rules, with the documentation prepared before loading.",
          "Every movement is photographed at load and at delivery. For high-value cargo we add sealed handling, a named custodian and a signed handover at each transfer, which is the only record that holds up when a claim is argued months later.",
        ],
      },
    ],
    specs: [
      ["Cargo types", "ODC, project, fragile, hazardous, high-value and equipment"],
      ["Planning", "Site survey, route survey and written movement plan"],
      ["Equipment", "Flatbed, low-bed, hydraulic axles, cranes and forklifts"],
      ["Compliance", "ODC permits, escorts and hazard classification"],
      ["Evidence", "Photographic record at load and delivery, sealed handover"],
    ],
    faqs: [
      ["How far in advance do you need to plan an over-dimensional move?", "For a permit-bearing ODC movement, plan on one to three weeks depending on the states crossed. Fragile or high-value moves inside normal dimensions can usually be arranged within a few days of the site survey."],
      ["Do you handle hazardous cargo?", "Yes, where the goods are correctly classified and the required licences are in place. We confirm classification, packaging group and documentation before accepting the consignment rather than at the check post."],
      ["Who is responsible if the equipment is damaged in transit?", "The movement is insured, and the photographic record at load and delivery establishes condition at each point. That evidence is what makes a claim payable instead of disputed."],
    ],
    industries: ["manufacturing-industrial", "oil-gas", "automotive-engineering", "bfsi"],
  },
  {
    slug: "courier-express",
    title: "Courier & Express Services",
    icon: "package",
    teaser: "Domestic and international express for documents, samples and time-critical parcels.",
    heroSub: "Time-definite movement for the consignments that cannot wait for the next scheduled truck.",
    intro: [
      "Some shipments are small and still urgent: a tender document, a replacement part that has a line stopped, a sample a customer is waiting on. Annantha runs domestic and international express with a committed delivery window and a person you can call about it.",
      "Volume customers get account-based billing and a single monthly invoice instead of paying counter rates per consignment, which usually produces a visible saving within the first quarter.",
    ],
    capabilities: [
      "Domestic express across India",
      "International express and courier",
      "Document and sample movement",
      "Time-definite and same-day options",
      "Bulk and e-commerce parcel handling",
      "Scheduled daily pickup from your premises",
      "Cash-on-delivery and prepaid handling",
      "Account billing with consolidated invoicing",
    ],
    sections: [
      {
        heading: "Time-definite, not best-effort",
        paras: [
          "Every express booking carries a committed delivery window, and exceptions are communicated the moment they are known. The difference between a courier that tells you about a delay and one that does not is the difference between managing your customer and apologising to them.",
          "Scheduled daily pickup means your dispatch team hands over at a fixed time rather than calling for a pickup and waiting.",
        ],
      },
      {
        heading: "Built for regular, repeat volume",
        paras: [
          "For businesses shipping daily (e-commerce sellers, distributors, service companies moving spares) we set up an account with agreed rates, consolidated billing and a reconciliation report.",
          "Returns and undelivered consignments are handled as a defined flow rather than left to accumulate at a branch.",
        ],
      },
    ],
    specs: [
      ["Coverage", "Domestic pan-India and international destinations"],
      ["Consignment types", "Documents, samples, parcels and bulk e-commerce"],
      ["Service levels", "Same-day, next-day and time-definite express"],
      ["Pickup", "Scheduled daily pickup for account customers"],
      ["Billing", "Account-based with consolidated monthly invoicing"],
    ],
    faqs: [
      ["Do you offer cash-on-delivery?", "Yes, with remittance on an agreed cycle and a reconciliation statement so COD collections can be matched against orders."],
      ["Can you arrange a fixed daily pickup?", "Yes. Account customers get a scheduled pickup window from their premises, which removes the daily call-and-wait."],
      ["How are undelivered shipments handled?", "They follow a defined re-attempt and return flow with status visibility, rather than sitting at a branch until someone asks."],
    ],
    industries: ["electronics-technology", "ecommerce-retail", "bfsi", "pharma-healthcare"],
  },
  {
    slug: "reverse-logistics",
    title: "Reverse Logistics",
    icon: "refresh",
    teaser: "Returns, repairs, replacements, recalls and disposal managed as a controlled flow.",
    heroSub: "The journey back, run with the same discipline as the journey out, so returns stop being a cost you cannot see.",
    intro: [
      "Most businesses measure outbound logistics closely and treat returns as an afterthought. That is where the leakage sits: unrecovered goods, unresolved credit notes, stock that is technically returned but physically untraceable. Annantha runs reverse flows with the same documentation discipline as forward movement.",
      "Every returned unit is picked up against a reference, inspected, graded and routed back to sellable stock, to repair, to the supplier, or to compliant disposal, with the outcome recorded so your finance team can close the loop.",
    ],
    capabilities: [
      "Customer and channel returns pickup",
      "Inspection, grading and disposition",
      "Repair and refurbishment routing",
      "Replacement and exchange delivery",
      "Product recall execution",
      "Supplier and vendor returns",
      "Scrap, e-waste and compliant disposal",
      "Return reconciliation and reporting",
    ],
    sections: [
      {
        heading: "Disposition decided on evidence",
        paras: [
          "Returned goods are inspected and graded against criteria you define (resellable, repairable, scrap) with photographs attached to the record. That removes the dispute that otherwise follows every return claim.",
          "Items that can go straight back into sellable stock do so quickly, which is where most of the recoverable value in a returns programme actually sits.",
        ],
      },
      {
        heading: "Recalls executed under time pressure",
        paras: [
          "A recall is a logistics problem with a regulatory deadline. We work from batch and lot references to locate affected stock across the chain, pull it back, and produce the reconciliation that proves what was recovered.",
          "Because the same team already handles your forward flow, we know where the stock went, which is the hard part of any recall.",
        ],
      },
    ],
    specs: [
      ["Flows handled", "Returns, repairs, replacements, recalls, disposal"],
      ["Inspection", "Graded disposition with photographic record"],
      ["Recovery", "Return-to-stock, repair routing or supplier return"],
      ["Disposal", "Compliant scrap and e-waste handling"],
      ["Reporting", "Return reconciliation against original despatch"],
    ],
    faqs: [
      ["Can you handle returns for our e-commerce channel?", "Yes, including customer pickup, inspection, grading and return-to-stock, with a reconciliation report against the original order."],
      ["Do you manage product recalls?", "We execute recalls from batch and lot references, recover affected stock and provide the documentation required to demonstrate what was recovered."],
      ["What happens to goods that cannot be resold?", "They are routed to repair, returned to the supplier, or sent for compliant disposal, whichever your policy specifies, and the outcome is recorded."],
    ],
    industries: ["ecommerce-retail", "electronics-technology", "fmcg", "automotive-engineering"],
  },
  {
    slug: "procurement",
    title: "Procurement Solutions",
    icon: "cart",
    teaser: "Sourcing, negotiation and purchase execution that lands at your dock on time.",
    heroSub: "Buying handled as part of the supply chain, because a good price on material that arrives late is not a saving.",
    intro: [
      "Procurement and logistics are usually run by different teams with different incentives, which is how a company ends up paying air freight to rescue a purchase that was placed to hit a price target. Annantha runs both, so sourcing decisions carry their delivery consequences with them.",
      "We source, compare, negotiate and execute the purchase, then move the material through our own network, giving you one accountable party from supplier gate to your floor.",
    ],
    capabilities: [
      "Supplier identification and evaluation",
      "Rate discovery and comparative analysis",
      "Commercial negotiation and finalisation",
      "Purchase order placement and follow-up",
      "Quality and quantity verification at source",
      "Consolidation of multi-supplier purchases",
      "Inbound movement to your site or our warehouse",
      "Spend reporting and savings tracking",
    ],
    sections: [
      {
        heading: "Sourcing with the landed cost in view",
        paras: [
          "A comparison that stops at unit price is incomplete. We evaluate suppliers on landed cost: price, freight, packaging, taxes, lead time and the working capital tied up in the resulting stock. That quite often reverses the apparent ranking.",
          "Supplier evaluation includes the practical checks: can they hold the lead time, do they have capacity at your peak, will they take a return.",
        ],
      },
      {
        heading: "Follow-up as a discipline",
        paras: [
          "Most purchase delays are not surprises; they are known a week in advance by someone who did not escalate. We follow up against the committed dispatch date and raise the exception early, with an alternative where one exists.",
          "Material is verified for quality and quantity before it leaves the supplier where the value justifies it, which is far cheaper than discovering the problem after it has been freighted across the country.",
        ],
      },
    ],
    specs: [
      ["Scope", "Sourcing, negotiation, PO execution and inbound movement"],
      ["Evaluation", "Landed-cost comparison across shortlisted suppliers"],
      ["Verification", "Quality and quantity checks at source where required"],
      ["Consolidation", "Multi-supplier purchases combined into single movements"],
      ["Reporting", "Spend, lead-time and savings tracking"],
    ],
    faqs: [
      ["Do you buy on your account or ours?", "Either model works. We can act as your purchasing agent against your account, or buy and supply on our own account, whichever suits your finance structure."],
      ["How do you demonstrate savings?", "Against a documented baseline: previous landed cost per unit versus current, with the comparison shared in the periodic spend report."],
      ["Can you handle urgent, one-off purchases?", "Yes. Spot sourcing for urgent requirements is a routine part of the service, including expedited inbound movement."],
    ],
    industries: ["manufacturing-industrial", "ecommerce-retail", "automotive-engineering", "fmcg"],
  },
  {
    slug: "vendor-management",
    title: "Vendor Management",
    icon: "users",
    teaser: "Onboarding, performance tracking and compliance across your whole vendor base.",
    heroSub: "One team holding your transporters, suppliers and service partners to the same standard.",
    intro: [
      "Companies that have grown by adding vendors one at a time usually end up with twenty relationships, no comparable performance data and no idea which ones are actually costing them money. Annantha takes over vendor administration and runs it to a single standard.",
      "That means documented onboarding, verified compliance, measured performance and a periodic review that results in decisions (renegotiate, replace or consolidate) rather than a report nobody acts on.",
    ],
    capabilities: [
      "Vendor identification and onboarding",
      "Documentation and compliance verification",
      "Rate negotiation and contract management",
      "SLA definition and performance scorecards",
      "Periodic performance review and rating",
      "Invoice verification and dispute resolution",
      "Vendor consolidation and rationalisation",
      "Escalation handling and corrective action",
    ],
    sections: [
      {
        heading: "Performance you can compare",
        paras: [
          "Each vendor is scored on the same measures: on-time performance, damage and shortage rate, documentation accuracy, responsiveness and billing correctness. Comparable scores are what make a renegotiation conversation possible.",
          "Scorecards are shared with the vendors themselves. Most performance problems improve once a supplier knows they are being measured on something specific.",
        ],
      },
      {
        heading: "Compliance kept current",
        paras: [
          "Registrations, licences, insurance cover and statutory documents are collected at onboarding and tracked to expiry, with renewals chased before they lapse. An expired permit discovered at a checkpoint is an avoidable, expensive surprise.",
          "Invoice verification against agreed rates catches the slow drift of unexplained charges that otherwise passes through accounts payable unchallenged.",
        ],
      },
    ],
    specs: [
      ["Scope", "Onboarding, contracting, performance, compliance, billing"],
      ["Measurement", "Standard scorecard across all vendors"],
      ["Compliance", "Document tracking with expiry and renewal follow-up"],
      ["Commercials", "Rate negotiation and invoice verification"],
      ["Review cycle", "Periodic performance review with corrective actions"],
    ],
    faqs: [
      ["Do we have to change our existing vendors?", "No. We usually start by managing the vendors you already use, measure them, and only recommend changes where the data supports it."],
      ["How are vendor disputes handled?", "Through a documented escalation path with agreed timelines, so disputes are resolved against evidence rather than relationship pressure."],
      ["Can this cover non-logistics vendors?", "Yes, the same onboarding, compliance and performance framework applies to suppliers and service partners generally."],
    ],
    industries: ["bfsi", "oil-gas", "fmcg", "automotive-engineering"],
  },
  {
    slug: "lubricant-logistics",
    title: "Lubricant Logistics",
    icon: "droplet",
    teaser: "Specialised handling, storage and distribution of lubricants, oils and allied products.",
    heroSub: "Packed lubricants and oils moved by crews who understand leakage, stacking limits and dangerous-goods paperwork.",
    intro: [
      "Lubricants look like ordinary packaged freight until something leaks. Drums, pails and packs carry specific stacking, segregation and handling requirements, and a single damaged container can contaminate an entire load and the vehicle with it.",
      "Annantha handles lubricant movement as a specialised flow: correct vehicle selection, trained loading crews, spill-aware handling and the documentation that regulated products require.",
    ],
    capabilities: [
      "Drum, pail, pack and bulk-pack movement",
      "OEM and distributor channel distribution",
      "Dedicated and shared vehicle options",
      "Stacking and segregation as per product norms",
      "Spill-aware handling and containment",
      "Dangerous-goods documentation where applicable",
      "Depot and distributor-point replenishment",
      "Storage with batch and lot traceability",
    ],
    sections: [
      {
        heading: "Handling that prevents the loss",
        paras: [
          "Loading crews are trained on stacking limits, drum orientation and securing, the three things that cause most in-transit lubricant damage. Vehicles are inspected for contamination before loading, because residue from a previous load is a real risk with oils.",
          "Where a consignment mixes grades or includes products with segregation requirements, the load plan reflects it rather than treating every carton the same.",
        ],
      },
      {
        heading: "Distribution across the channel",
        paras: [
          "We replenish depots, distributors and retail points on scheduled routes, with batch traceability maintained through storage and dispatch so a quality query can be traced to a specific lot.",
          "For OEM and industrial customers, delivery is coordinated to plant schedules and unloading availability rather than arriving unannounced.",
        ],
      },
    ],
    specs: [
      ["Pack types", "Drums, barrels, pails, packs and bulk packs"],
      ["Vehicles", "Closed body and container, inspected before loading"],
      ["Handling", "Trained crews with stacking and segregation protocol"],
      ["Compliance", "Dangerous-goods documentation where applicable"],
      ["Traceability", "Batch and lot tracking through storage and dispatch"],
    ],
    faqs: [
      ["Do you handle hazardous-classified lubricants?", "We handle packed lubricants and allied products including those with dangerous-goods classification, with the required documentation and vehicle compliance in place."],
      ["Can you manage distributor replenishment on a schedule?", "Yes. Scheduled route-based replenishment to depots and distributor points is a standard part of this service."],
      ["Is batch traceability maintained?", "Yes, through both storage and dispatch, so any quality query can be traced back to a specific batch and lot."],
    ],
    industries: ["oil-gas", "automotive-engineering", "fmcg"],
  },
  {
    slug: "atm-movement",
    title: "ATM Movement & Cash Logistics",
    icon: "atm",
    teaser: "Secure ATM shifting, installation support and sensitive asset movement for BFSI.",
    heroSub: "High-value, high-sensitivity movement handled with the security protocol and documentation that banking operations require.",
    intro: [
      "Moving an ATM is not a furniture job. The machine is heavy, sensitive, expensive and part of a regulated banking estate, and the site it is going into usually has access constraints that only become apparent on arrival.",
      "Annantha handles ATM shifting, installation support and the associated secure movement for banks, white-label operators and their service partners, with site surveys, trained crews and a documented chain of custody at every handover.",
    ],
    capabilities: [
      "ATM shifting between sites",
      "New site installation support",
      "Site survey and access assessment",
      "Specialised lifting and handling equipment",
      "Secure, escorted movement",
      "Chain-of-custody documentation",
      "Decommissioning and return movement",
      "Coordination with bank and vendor teams",
    ],
    sections: [
      {
        heading: "Surveyed before it is scheduled",
        paras: [
          "Access, floor loading, lift dimensions, approach road and permitted working hours are assessed before a date is committed. Most failed ATM moves fail on a detail that a thirty-minute site visit would have caught.",
          "The move plan is shared in advance with the bank's team and the site so everyone is working from the same sequence.",
        ],
      },
      {
        heading: "Custody documented at every handover",
        paras: [
          "Asset condition is recorded at pickup and again at delivery, with serial numbers and photographs. Each handover is signed. For a regulated asset, the documentation is as much the deliverable as the movement itself.",
          "Movements are escorted where the value and route require it, with route and timing planned rather than left to the driver.",
        ],
      },
    ],
    specs: [
      ["Scope", "Shifting, installation support, decommissioning and return"],
      ["Pre-work", "Site survey covering access, loading and working hours"],
      ["Equipment", "Specialised lifting and handling gear with trained crew"],
      ["Security", "Escorted movement with planned route and timing"],
      ["Documentation", "Serial-level chain of custody with condition record"],
    ],
    faqs: [
      ["Do you carry out a site survey before the move?", "Yes, as standard. Access, floor loading, lift dimensions and permitted working hours are assessed before a move date is confirmed."],
      ["How is the asset tracked during movement?", "Through serial-level chain-of-custody documentation with condition records and photographs captured at pickup and delivery, and a signature at each handover."],
      ["Can you coordinate with our existing ATM service vendor?", "Yes. We routinely work alongside bank teams, white-label operators and their installation or maintenance vendors."],
    ],
    industries: ["bfsi"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
