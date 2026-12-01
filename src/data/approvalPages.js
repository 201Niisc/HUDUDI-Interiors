// One page per approval at /approvals/<slug>/.
// `authorities` lists the names (as written in approvals.js) whose jobs appear
// under "Recent approvals" on that page; `match` (optional) replaces that filter.
// Optional: `recentTitle`, `ctaTitle`, `documentsNote`, `completionDocuments`, `reviews` (filter over testimonials.js).
export const approvalPages = [
  {
    slug: 'dm-food-control-approval',
    name: 'DM Food Control Approval',
    authority: 'Dubai Municipality – Food Safety Department',
    metaTitle: 'DM Food Control Approval in Dubai',
    metaDescription:
      'Get your Dubai Municipality Food Control approval for restaurants, cafes, bakeries and groceries. Layout drawings, submission and follow-up handled by HUDUDI Interiors.',
    intro:
      'Every food business in Dubai needs Dubai Municipality Food Control approval before it can open or change its layout. We prepare the layout drawings, submit them and follow up until your approval is issued.',
    authorities: ['DM Food Control', 'DM Food Truck Approval', 'Foodwatch Registration'],
    ctaTitle: 'Need a DM Food Control approval?',
    whoNeeds: [
      'New restaurants, cafes and cafeterias',
      'Bakeries, sweets shops and central kitchens',
      'Groceries, minimarts and butcheries',
      'Food trucks and food kiosks',
      'Existing outlets changing their layout, kitchen or activity',
      'Any change to the business name on your trade licence',
    ],
    documents: ['Trade licence', 'Tenancy contract (Ejari)'],
    documentsNote: 'That’s all we need from you. We prepare everything else, including the layout drawings.',
    steps: [
      { title: 'Site visit', desc: 'We visit the unit, check the kitchen and food areas, and list what the layout needs to meet food safety requirements.' },
      { title: 'Layout drawings', desc: 'Our team prepares the food-area layout showing preparation, storage, washing and service zones, equipment and finishes.' },
      { title: 'Submission', desc: 'We submit the drawings and documents to Dubai Municipality and answer any comments from the reviewer.' },
      { title: 'Approval', desc: 'The approval is issued and your licence can be completed. We can also arrange Foodwatch registration and staff training.' },
    ],
    faqs: [
      {
        q: 'Do I need DM Food Control approval for a small cafeteria or kiosk?',
        a: 'Yes. Any outlet that prepares, stores or sells food needs Food Control approval, whatever its size. Food trucks and temporary kiosks have their own approval route, which we also handle.',
      },
      {
        q: 'Can you prepare the layout drawings?',
        a: 'Yes. Our in-house design team prepares the layout drawings required for submission, so you do not need a separate consultant.',
      },
      {
        q: 'Do I need a new approval if I change my business name?',
        a: 'Yes. Any change to the business name on your trade licence requires a new DM Food Control approval. We handle the resubmission for you.',
      },
      {
        q: 'What documents do I need to provide?',
        a: 'Just your trade licence and tenancy contract (Ejari). We prepare the layout drawings and everything else needed for the submission.',
      },
      {
        q: 'Do my staff need training?',
        a: 'Food businesses need a trained Person in Charge (PIC) and staff food-safety training. We can arrange Health & Safety and PIC training alongside your approval.',
      },
      {
        q: 'Do you also handle Dubai Civil Defense and landlord approvals?',
        a: 'Yes. Most food outlets also need Dubai Civil Defense (DCD) approval and a landlord or master-developer permit such as Trakhees or Dubai Holding. We can manage all of them together.',
      },
    ],
  },
  {
    slug: 'civil-defense-approval',
    name: 'Dubai Civil Defense Approval',
    authority: 'Dubai Civil Defense (DCD) – Fire & Life Safety',
    metaTitle: 'Dubai Civil Defense (DCD) Approval',
    metaDescription:
      'Dubai Civil Defense (DCD) fire and life safety approval and completion for shops, offices, restaurants, clinics and warehouses. Drawings, submission and follow-up by HUDUDI Interiors.',
    intro:
      'Every commercial fit-out in Dubai needs Dubai Civil Defense (DCD) approval for its fire and life safety systems. We prepare the fire and life safety drawings, submit them, follow up until the approval is issued, and handle the DCD completion once the works are done.',
    authorities: ['Dubai Civil Defense'],
    ctaTitle: 'Need a Dubai Civil Defense approval?',
    whoNeeds: [
      'New shops, offices and showrooms',
      'Restaurants, cafes and cafeterias',
      'Pharmacies, clinics and salons',
      'Warehouses, workshops and mezzanine additions',
      'Existing units changing their interior layout',
    ],
    documents: ['Trade licence', 'Tenancy contract (Ejari)', 'Description of activity'],
    documentsNote: 'That’s all we need from you to start. We prepare everything else, including the fire and life safety drawings.',
    completionDocuments: [
      'Annual Maintenance Contract (AMC)',
      'Equipment supply and warranty certificate',
      'Legal translation of the work permit',
      'Interface certificate of the Fire Alarm Control Panel (FACP)',
    ],
    steps: [
      { title: 'Site visit', desc: 'We visit the unit, check the existing fire fighting and fire alarm systems and note what the new layout needs.' },
      { title: 'Fire & life safety drawings', desc: 'Our team prepares the fire fighting (sprinkler layout), fire alarm (smoke and heat detectors, FACP, voids) and emergency exit drawings.' },
      { title: 'Submission', desc: 'We submit the drawings to Dubai Civil Defense and answer any comments from the reviewer.' },
      { title: 'Approval', desc: 'The DCD approval is issued so the fit-out works can go ahead.' },
      { title: 'Inspection & Completion', desc: 'Once the works are finished, we prepare the completion documents and arrange the Dubai Civil Defense inspection, so the unit is cleared to operate.' },
    ],
    faqs: [
      {
        q: 'Do I need Dubai Civil Defense approval for a small shop or office?',
        a: 'Yes. Any commercial unit being fitted out or changed needs DCD approval, whatever its size, so its fire and life safety systems match the new layout.',
      },
      {
        q: 'I’m taking over an existing unit without changing the layout. Do I need a new approval?',
        a: 'No. If you are not changing the interior layout, the existing Dubai Civil Defense approval from the previous tenant is enough.',
      },
      {
        q: 'What do the fire and life safety drawings include?',
        a: 'They cover fire fighting (the sprinkler layout), the fire alarm system (smoke and heat detectors, the Fire Alarm Control Panel and voids) and emergency exits, all matched to your layout. Our in-house team prepares them.',
      },
      {
        q: 'What is DCD completion?',
        a: 'After the fit-out works are finished, Dubai Civil Defense inspects the site to confirm the installed systems match the approved drawings. Completion needs an Annual Maintenance Contract, the equipment supply and warranty certificate, a legal translation of the work permit and the FACP interface certificate. We prepare the file and arrange the inspection.',
      },
      {
        q: 'What documents do I need to provide?',
        a: 'To start, just your trade licence, tenancy contract (Ejari) and a description of your activity. We prepare the drawings and everything else needed for the submission.',
      },
      {
        q: 'Do you also handle DM and landlord approvals?',
        a: 'Yes. Most units also need Dubai Municipality approval and a landlord or master-developer permit such as Trakhees, Dubai Holding or DDA. We can manage all of them together.',
      },
    ],
  },
  {
    slug: 'trakhees-permits',
    name: 'Trakhees Permits',
    authority: 'Trakhees – Ports, Customs & Free Zone Corporation',
    metaTitle: 'Trakhees Fit-Out & Modification Permits in Dubai',
    metaDescription:
      'Trakhees fit-out work permits, modification permits and temporary kiosk permits in Dubai and its free zone areas. Drawings, submission, inspection and completion handled by HUDUDI Interiors.',
    intro:
      'Shops, offices, warehouses and villas in Trakhees-regulated and free zone areas need a Trakhees permit before any fit-out or modification work starts. We prepare the drawings, submit them, follow up until the permit is issued, and handle the inspection and completion once the works are done.',
    authorities: ['Trakhees', 'Trakhees Temporary Kiosk Permit'],
    recentTitle: 'Recent Trakhees permits',
    ctaTitle: 'Need a Trakhees permit?',
    whoNeeds: [
      'Shops, restaurants and offices in Trakhees-regulated areas such as International City, Dubai Maritime City and free zone areas',
      'Warehouses and workshops in free zone areas',
      'Villa modifications such as car sheds and extensions',
      'Temporary kiosks and stalls',
      'Existing units changing their interior layout',
    ],
    documents: [
      'Trade licence',
      'Tenancy contract (Ejari)',
      'Landlord NOC',
      'Affection plan / Trakhees site plan',
      'Developer NOC',
      'Existing approved drawings',
      'Contractor appointment letter',
      'Application form for modification NOC',
    ],
    documentsNote: 'We prepare the new drawings and put the full submission together for you.',
    completionDocuments: ['Approved DCD drawings', 'Application form for MCC'],
    steps: [
      { title: 'Site visit', desc: 'We visit the unit or villa, confirm which Trakhees permit applies and note what the works involve.' },
      { title: 'Drawings', desc: 'Our team prepares the drawings Trakhees needs for the fit-out or modification.' },
      { title: 'Submission', desc: 'We submit the drawings with the landlord and developer NOCs and answer any comments from the reviewer.' },
      { title: 'Permit', desc: 'The Trakhees permit is issued so the works can start on site.' },
      { title: 'Inspection & Completion', desc: 'Once the works are finished, we submit the completion documents and arrange the Trakhees inspection and completion.' },
    ],
    faqs: [
      {
        q: 'How do I know if my unit needs a Trakhees permit?',
        a: 'It depends on the area. Units in Trakhees-regulated communities and free zone areas, such as International City and Dubai Maritime City, need a Trakhees permit. Send us your location and we will confirm.',
      },
      {
        q: 'What types of Trakhees permits do you handle?',
        a: 'Fit-out work permits, modification permits for shops, offices and villas, and temporary kiosk permits, along with the inspection and completion.',
      },
      {
        q: 'Do I need a landlord NOC and developer NOC?',
        a: 'Yes. Trakhees needs both a landlord NOC and a developer NOC with the submission, along with the affection plan or Trakhees site plan. We tell you exactly what to request.',
      },
      {
        q: 'What documents do I need to provide?',
        a: 'Your trade licence, Ejari, landlord NOC, developer NOC, affection plan or Trakhees site plan, the existing approved drawings, the contractor appointment letter and the modification NOC application form. For completion, the approved DCD drawings and the MCC application form. We prepare the new drawings and the rest of the file.',
      },
      {
        q: 'Do you also handle Dubai Civil Defense and DM approvals?',
        a: 'Yes. Most units in these areas also need Dubai Civil Defense (DCD) approval, and food outlets need DM Food Control approval. We can manage all of them together.',
      },
    ],
  },
  {
    slug: 'restaurant-fnb-fit-out-approvals',
    name: 'Restaurant & F&B Fit-Out Approvals',
    authority: 'DM Food Control · DCD Gas · DM or DCD & Trakhees',
    metaTitle: 'Restaurant & F&B Fit-Out Approvals in Dubai',
    metaDescription:
      'All the approvals for restaurants, cafes, kitchens and F&B outlets in Dubai: DM Food Control, DCD gas approval, then DM or DCD and Trakhees depending on the area. Handled by HUDUDI Interiors.',
    intro:
      'Every kitchen and F&B outlet in Dubai, from restaurants and cafes to bakeries and central kitchens, needs several approvals in the right order: DM Food Control first, then the Dubai Civil Defense gas approval, then the area approval. We handle all of them together, from the first drawings to completion, so you deal with one team.',
    authorities: [],
    match: (a) => /restaurant|cafe|cafeteria|bakery|butcher|grocery|sweets|catering|food truck|kiosk/i.test(a.type ?? ''),
    recentTitle: 'Recent restaurant & F&B approvals',
    ctaTitle: 'Opening a restaurant or cafe?',
    reviews: (t) => t.food,
    approvalsNeededNote: 'Covers all kitchen and F&B outlets. The approvals go in this order:',
    approvalsNeeded: [
      { label: 'First', name: 'DM Food Control', href: '/approvals/dm-food-control-approval/', desc: 'Approval of the food-area layout by Dubai Municipality.' },
      { label: 'Then', name: 'DCD Gas Approval', desc: 'Dubai Civil Defense approval for the kitchen gas installation.' },
      {
        label: 'Then, depending on the area',
        options: [
          {
            area: 'Free zone',
            approvals: [
              { name: 'DCD', href: '/approvals/civil-defense-approval/' },
              { name: 'Trakhees', href: '/approvals/trakhees-permits/' },
            ],
          },
          {
            area: 'Mainland',
            approvals: [{ name: 'DM', href: '/approvals/dubai-municipality-approval/' }],
            note: 'DCD is included in the DM submission.',
          },
        ],
      },
    ],
    steps: [
      { title: 'Site visit', desc: 'We visit the unit, confirm which approvals your location and activity need, and plan the order of submissions.' },
      { title: 'Drawings', desc: 'Our team prepares the food-area layout and the fire and life safety drawings in-house.' },
      { title: 'Submissions', desc: 'We submit in the right order: DM Food Control, then DCD gas, then DM or DCD and Trakhees, and answer every comment.' },
      { title: 'Approvals', desc: 'The approvals are issued so your fit-out works can start and your licence can be completed.' },
      { title: 'Inspection & Completion', desc: 'Once the works are finished, we arrange the inspections and completion, plus Foodwatch registration and staff training.' },
    ],
    faqs: [
      {
        q: 'Which approvals does a new restaurant in Dubai need?',
        a: 'DM Food Control comes first, followed by the Dubai Civil Defense (DCD) gas approval. After that it depends on the area: in free zone areas you need DCD and Trakhees, and on the mainland you need DM, with DCD included in the DM submission.',
      },
      {
        q: 'Can you handle all the approvals together?',
        a: 'Yes. We prepare all the drawings in-house and run the submissions together, so one approval does not hold up another.',
      },
      {
        q: 'I’m taking over an existing restaurant. Do I need new approvals?',
        a: 'If you change the layout or the business name on the trade licence, yes. If nothing changes, some existing approvals from the previous tenant can be used. We check this for you.',
      },
      {
        q: 'Do you also do the fit-out works?',
        a: 'Yes. Our team can carry out the fit-out works after the approvals, then arrange the inspections and completion.',
      },
      {
        q: 'Do you arrange Foodwatch registration and staff training?',
        a: 'Yes. We can arrange Foodwatch registration and Health & Safety and Person in Charge (PIC) training alongside your approvals.',
      },
    ],
  },
  {
    slug: 'dubai-municipality-approval',
    name: 'Dubai Municipality Approval',
    authority: 'Dubai Municipality – Building & Modification Permits',
    metaTitle: 'Dubai Municipality (DM) Fit-Out & Modification Approval',
    metaDescription:
      'Dubai Municipality approvals for warehouse modifications, mezzanines, offices and shops in Dubai. Drawings, submission, inspection and completion handled by HUDUDI Interiors.',
    intro:
      'Fit-out and modification works in Dubai Municipality areas, such as warehouse modifications and mezzanines, need DM approval before the works start, with the Dubai Civil Defense submission included in it. We prepare the drawings, submit them, follow up until the approval is issued, and handle the inspection and completion.',
    authorities: ['Dubai Municipality'],
    recentTitle: 'Recent Dubai Municipality approvals',
    ctaTitle: 'Need a Dubai Municipality approval?',
    whoNeeds: [
      'Warehouse modifications and mezzanine additions',
      'Workshops and industrial units',
      'Offices and shops in Dubai Municipality areas',
      'Units changing their layout or activity',
    ],
    documents: ['Trade licence', 'Tenancy contract (Ejari)', 'Landlord NOC'],
    documentsNote: 'In areas that need DM approval, the Dubai Civil Defense (DCD) submission is included in the DM submission, so there is no separate DCD application. We prepare the drawings and put the full submission together for you.',
    steps: [
      { title: 'Site visit', desc: 'We visit the unit, check the existing approved drawings and note what the modification involves.' },
      { title: 'Drawings', desc: 'Our team prepares the architectural and structural drawings Dubai Municipality needs.' },
      { title: 'Submission', desc: 'We submit the drawings and documents to Dubai Municipality and answer any comments from the reviewer.' },
      { title: 'Approval', desc: 'The approval is issued so the works can start on site.' },
      { title: 'Inspection & Completion', desc: 'Once the works are finished, we arrange the Dubai Municipality inspection and completion.' },
    ],
    faqs: [
      {
        q: 'Is this the same as DM Food Control approval?',
        a: 'No. DM Food Control approval is for food businesses. This approval covers building works such as warehouse modifications, mezzanines and layout changes. Food outlets may need both.',
      },
      {
        q: 'Do I need approval to add a mezzanine to my warehouse?',
        a: 'Yes. A mezzanine changes the structure and floor area, so it needs Dubai Municipality approval before the works start. The Dubai Civil Defense submission is included in the DM submission.',
      },
      {
        q: 'What documents do I need to provide?',
        a: 'Just your trade licence, Ejari and landlord NOC. We prepare the drawings and the rest of the file.',
      },
      {
        q: 'Do I need a separate Dubai Civil Defense approval?',
        a: 'No. In areas that need DM approval, the Dubai Civil Defense (DCD) submission is included in the DM submission, and we handle it as one application.',
      },
    ],
  },
  {
    slug: 'dda-approval',
    name: 'DDA Approval',
    authority: 'Dubai Development Authority',
    metaTitle: 'DDA Fit-Out & Modification Approval in Dubai',
    metaDescription:
      'Dubai Development Authority (DDA) fit-out and modification approvals for shops, offices, salons and villas. Drawings, submission, inspection and completion handled by HUDUDI Interiors.',
    intro:
      'Shops, offices and villas in DDA-regulated communities need Dubai Development Authority approval before any fit-out or modification work starts. We get the Dubai Civil Defense approval first, then submit to DDA, follow up until the permit is issued, and handle the inspection and completion.',
    authorities: ['DDA'],
    ctaTitle: 'Need a DDA approval?',
    whoNeeds: [
      'Shops, salons and offices in DDA-regulated communities',
      'Restaurants and cafes in DDA areas',
      'Villa modifications in DDA communities',
      'Existing units changing their interior layout',
    ],
    documents: ['NOC from the building owner', 'Tenancy contract (Ejari)', 'Contractor appointment letter', 'DCD approval'],
    documentsNote: 'The Dubai Civil Defense (DCD) approval comes before the DDA submission. If you don’t have it yet, we get it for you first.',
    steps: [
      { title: 'Site visit', desc: 'We visit the unit or villa, confirm DDA is the right authority and note what the works involve.' },
      { title: 'Drawings', desc: 'Our team prepares the fit-out and fire and life safety drawings in-house.' },
      { title: 'DCD approval', desc: 'We get the Dubai Civil Defense approval first, as DDA needs it with the submission.' },
      { title: 'DDA submission & permit', desc: 'We submit to DDA with the building owner’s NOC and answer any comments, until the permit is issued and works can start.' },
      { title: 'Inspection & Completion', desc: 'Once the works are finished, we arrange the DDA inspection and completion.' },
    ],
    faqs: [
      {
        q: 'How do I know if my unit is under DDA?',
        a: 'It depends on the community. Send us your location and we will confirm whether DDA or another authority applies.',
      },
      {
        q: 'Do you handle villa modifications under DDA?',
        a: 'Yes. We prepare the drawings and handle the DDA and Dubai Civil Defense approvals for villa modifications.',
      },
      {
        q: 'What documents do I need to provide?',
        a: 'The NOC from the building owner, your Ejari, the contractor appointment letter and the DCD approval. If you don’t have the DCD approval yet, we get it for you first.',
      },
      {
        q: 'Do I need Dubai Civil Defense approval before DDA?',
        a: 'Yes. DDA needs the Dubai Civil Defense (DCD) approval with the submission, so DCD comes first. We handle both, in the right order.',
      },
    ],
  },
  {
    slug: 'dso-approval',
    name: 'DSO Approval',
    authority: 'Dubai Silicon Oasis Authority',
    metaTitle: 'DSO Fit-Out Approval in Dubai Silicon Oasis',
    metaDescription:
      'Dubai Silicon Oasis (DSO) fit-out approvals and completion for offices, restaurants and shops, with Dubai Civil Defense. Drawings, submission and follow-up handled by HUDUDI Interiors.',
    intro:
      'Every fit-out in Dubai Silicon Oasis needs DSO approval and a separate Dubai Civil Defense (DCD) approval. We prepare the drawings, make both submissions, follow up until the approvals are issued, and handle the inspection and completion.',
    authorities: ['DSO', 'Dubai Silicon Oasis'],
    recentTitle: 'Recent DSO approvals',
    ctaTitle: 'Fitting out in Dubai Silicon Oasis?',
    whoNeeds: [
      'Offices in Dubai Silicon Oasis, including IT Plaza',
      'Restaurants and cafes in Dubai Silicon Oasis',
      'Shops and showrooms in Dubai Silicon Oasis',
      'Existing units changing their interior layout',
    ],
    documents: [
      'Consultant and contractor appointment letters',
      'Contractor All Risk (C.A.R.) insurance policy',
      'Original notification letter from the building owner',
      'Tenancy contract (Ejari)',
      'Trade licence',
    ],
    documentsNote: 'We prepare the drawings and put the full submission together for you.',
    steps: [
      { title: 'Site visit', desc: 'We visit the unit and note what the new layout needs.' },
      { title: 'Drawings', desc: 'Our team prepares the fit-out and fire and life safety drawings in-house.' },
      { title: 'Submission', desc: 'We make separate submissions to DSO and Dubai Civil Defense and answer any comments from the reviewers.' },
      { title: 'Approval', desc: 'The DSO and DCD approvals are issued so the works can start.' },
      { title: 'Inspection & Completion', desc: 'Once the works are finished, we arrange the inspections and the DSO and DCD completion.' },
    ],
    faqs: [
      {
        q: 'Do I need both DSO and Dubai Civil Defense approval?',
        a: 'Yes. DSO and Dubai Civil Defense (DCD) are separate approvals with separate submissions. We handle both for you.',
      },
      {
        q: 'What is DSO completion?',
        a: 'After the works are finished, DSO inspects the unit and issues the completion. We prepare the file and arrange the inspection.',
      },
      {
        q: 'What documents do I need to provide?',
        a: 'The consultant and contractor appointment letters, the Contractor All Risk (C.A.R.) insurance policy, the original notification letter from the building owner, your Ejari and trade licence. We prepare the drawings and the rest of the file.',
      },
    ],
  },
  {
    slug: 'dubai-holding-approval',
    name: 'Dubai Holding Approval',
    authority: 'Dubai Holding Community Management (DHCM)',
    metaTitle: 'Dubai Holding (DHCM) Approval & Permits in Dubai',
    metaDescription:
      'Dubai Holding (DHCM) approvals and minor modification permits for shops, restaurants and villas in Dubai Holding communities such as International City. Handled by HUDUDI Interiors.',
    intro:
      'Units in Dubai Holding communities, such as International City, need Dubai Holding approval before fit-out, modification, shop front or outdoor seating works. We prepare the drawings, submit them and follow up until the permit is issued.',
    about: [
      'Dubai Holding Community Management (DHCM) manages several communities as the landlord and master developer. Before any works start in these communities, Dubai Holding must approve them, alongside the authority approvals such as Trakhees and Dubai Civil Defense.',
      'Common Dubai Holding approvals include fit-out permits, minor modification permits, shop front and signage changes, and outdoor seating NOCs.',
    ],
    authorities: ['Dubai Holding', 'Dubai Holding Permit'],
    recentTitle: 'Recent Dubai Holding approvals',
    ctaTitle: 'Need a Dubai Holding approval?',
    faqs: [
      { q: 'Which areas need Dubai Holding approval?', a: 'Units in communities managed by Dubai Holding, such as International City. Send us your location and we will confirm.' },
      { q: 'What is a minor modification permit?', a: 'A Dubai Holding permit for smaller changes to a unit, such as layout changes, shop fronts or signage, without a full fit-out.' },
      { q: 'Do I also need Trakhees and Dubai Civil Defense?', a: 'Usually yes. Dubai Holding approves the works as landlord and master developer, while Trakhees and Dubai Civil Defense issue the authority approvals. We handle all of them together.' },
      { q: 'Do you handle outdoor seating approval?', a: 'Yes. We prepare the drawings and apply for the Dubai Holding outdoor seating NOC.' },
    ],
  },
  {
    slug: 'nakheel-noc',
    name: 'Nakheel NOC',
    authority: 'Nakheel – Master Developer',
    metaTitle: 'Nakheel NOC for Fit-Out & Modifications in Dubai',
    metaDescription:
      'Nakheel NOC for fit-out and modification works in Nakheel communities in Dubai, for shops, offices and villas. Drawings, submission and follow-up by HUDUDI Interiors.',
    intro:
      'Shops, offices and villas in Nakheel communities need a Nakheel NOC before any fit-out or modification works. We prepare the drawings, submit them to Nakheel and follow up until the NOC is issued.',
    about: [
      'Nakheel is the master developer of several of Dubai’s largest communities. As master developer, it must approve fit-out and modification works in its communities before the authority approvals, such as Trakhees and Dubai Civil Defense, can go ahead.',
      'The NOC confirms that the works meet Nakheel’s community and building rules.',
    ],
    authorities: ['Nakheel'],
    recentTitle: 'Recent Nakheel approvals',
    ctaTitle: 'Need a Nakheel NOC?',
    faqs: [
      { q: 'Do I need a Nakheel NOC for my unit or villa?', a: 'If your unit or villa is in a Nakheel community and you are carrying out fit-out or modification works, yes. Send us your location and we will confirm.' },
      { q: 'Do I still need Trakhees and Dubai Civil Defense?', a: 'Usually yes. The Nakheel NOC is the master-developer approval, and the authority approvals follow. We handle all of them together.' },
      { q: 'Do you handle villa modifications?', a: 'Yes. We prepare the drawings and handle the Nakheel NOC and the authority approvals for villa modifications.' },
    ],
  },
  {
    slug: 'dewa-approval',
    name: 'DEWA Approval',
    authority: 'Dubai Electricity & Water Authority',
    metaTitle: 'DEWA Approval for Fit-Outs in Dubai',
    metaDescription:
      'DEWA approvals for fit-outs in Dubai: electrical and water connections and load changes for shops, restaurants and offices. Drawings, submission and follow-up by HUDUDI Interiors.',
    intro:
      'Fit-outs that need a new electricity or water connection, or a change in electrical load, need DEWA approval. We prepare the drawings, submit them to DEWA and follow up until the approval is issued.',
    about: [
      'Dubai Electricity & Water Authority (DEWA) approves electrical and water works in Dubai. During a fit-out, DEWA approval is needed when a unit needs a new connection, more electrical load, or changes to its electrical or water installation.',
      'It is common for restaurants and kitchens, which often need a higher electrical load than the unit was built with.',
    ],
    authorities: ['DEWA'],
    ctaTitle: 'Need a DEWA approval?',
    faqs: [
      { q: 'When do I need DEWA approval for a fit-out?', a: 'When the unit needs a new electricity or water connection, a higher electrical load, or changes to its electrical or water installation. We check this at the site visit.' },
      { q: 'Do restaurants need DEWA approval?', a: 'Often, yes. Kitchens usually need more electrical load and new water points than an empty unit has.' },
      { q: 'Can you prepare the electrical drawings?', a: 'Yes. Our in-house team prepares the drawings needed for the DEWA submission.' },
    ],
  },
  {
    slug: 'jafza-noc',
    name: 'JAFZA NOC',
    authority: 'Jebel Ali Free Zone',
    metaTitle: 'JAFZA NOC for Fit-Out Works in Jebel Ali Free Zone',
    metaDescription:
      'JAFZA NOC for fit-out and modification works in Jebel Ali Free Zone offices, warehouses and showrooms, with Trakhees and Dubai Civil Defense. Handled by HUDUDI Interiors.',
    intro:
      'Fit-out and modification works in Jebel Ali Free Zone need a JAFZA NOC before the authority approvals. We prepare the drawings, apply for the NOC and handle the Trakhees and Dubai Civil Defense approvals that follow.',
    about: [
      'Jebel Ali Free Zone (JAFZA) is one of Dubai’s largest free zones. As the free zone operator, JAFZA must approve fit-out and modification works in its offices, warehouses and showrooms with a NOC.',
      'After the JAFZA NOC, the works also need the free zone authority approvals from Trakhees and Dubai Civil Defense.',
    ],
    authorities: ['JAFZA'],
    recentTitle: 'Recent JAFZA approvals',
    ctaTitle: 'Fitting out in JAFZA?',
    faqs: [
      { q: 'Do I need a JAFZA NOC for a fit-out?', a: 'Yes. Fit-out and modification works in Jebel Ali Free Zone need a JAFZA NOC before the authority approvals.' },
      { q: 'What approvals come after the JAFZA NOC?', a: 'Usually Trakhees and Dubai Civil Defense approvals. We handle all of them in the right order.' },
      { q: 'Do you handle warehouses in JAFZA?', a: 'Yes. We handle offices, warehouses, mezzanines and showrooms in Jebel Ali Free Zone.' },
    ],
  },
  {
    slug: 'dubai-south-approval',
    name: 'Dubai South Approval',
    authority: 'Dubai South',
    metaTitle: 'Dubai South Fit-Out Approval',
    metaDescription:
      'Dubai South approvals for fit-out and modification works in offices, shops, warehouses and villas in Dubai South. Drawings, submission and follow-up by HUDUDI Interiors.',
    intro:
      'Units in Dubai South need Dubai South approval before any fit-out or modification works. We prepare the drawings, submit them and follow up until the approval is issued, along with the Dubai Civil Defense approval.',
    about: [
      'Dubai South is a master-planned city around Al Maktoum International Airport, with its own authority for building and fit-out approvals.',
      'Offices, shops, warehouses and villas in Dubai South need its approval before fit-out or modification works start.',
    ],
    authorities: ['Dubai South'],
    recentTitle: 'Recent Dubai South approvals',
    ctaTitle: 'Fitting out in Dubai South?',
    faqs: [
      { q: 'Does my unit need Dubai South approval?', a: 'If it is in Dubai South and you are carrying out fit-out or modification works, yes. Send us your location and we will confirm.' },
      { q: 'Do I also need Dubai Civil Defense approval?', a: 'Usually yes, for the fire and life safety systems. We handle both together.' },
    ],
  },
  {
    slug: 'concordia-noc',
    name: 'Concordia NOC',
    authority: 'Concordia – Community Management',
    metaTitle: 'Concordia NOC for Fit-Out Works in Dubai',
    metaDescription:
      'Concordia NOC for fit-out and modification works in buildings and communities managed by Concordia in Dubai. Drawings, submission and follow-up by HUDUDI Interiors.',
    intro:
      'Buildings and communities managed by Concordia need a Concordia NOC before fit-out or modification works start. We prepare the drawings, apply for the NOC and follow up until it is issued.',
    about: [
      'Concordia is a community management company that manages buildings and communities in Dubai on behalf of their owners.',
      'Where Concordia manages a building, its NOC is needed before fit-out or modification works, alongside the authority approvals.',
    ],
    authorities: ['Concordia'],
    recentTitle: 'Recent Concordia approvals',
    ctaTitle: 'Need a Concordia NOC?',
    faqs: [
      { q: 'How do I know if my building is managed by Concordia?', a: 'Your landlord or building management can confirm, or send us your location and we will check.' },
      { q: 'Do I still need authority approvals?', a: 'Yes. The Concordia NOC is the building management approval. Authority approvals such as Dubai Civil Defense are still needed, and we handle them together.' },
    ],
  },
];

// Display order, short names and one-line summaries for the approvals list page and footer.
export const approvalNav = [
  ['restaurant-fnb-fit-out-approvals', 'Restaurant & F&B', 'DM Food Control, DCD gas and area approvals for every kitchen and F&B outlet.'],
  ['dm-food-control-approval', 'DM Food Control', 'Food-area layout approval for restaurants, cafes, bakeries and groceries.'],
  ['dubai-municipality-approval', 'Dubai Municipality', 'Fit-out and modification approvals on the mainland, with DCD included.'],
  ['civil-defense-approval', 'Dubai Civil Defense (DCD)', 'Fire and life safety approval and completion for commercial units.'],
  ['trakhees-permits', 'Trakhees', 'Fit-out, modification and kiosk permits in free zone areas.'],
  ['dda-approval', 'DDA', 'Fit-out and modification approvals in DDA communities.'],
  ['dso-approval', 'DSO', 'Fit-out approvals and completion in Dubai Silicon Oasis.'],
  ['dubai-holding-approval', 'Dubai Holding', 'Fit-out, modification and outdoor seating permits in Dubai Holding communities.'],
  ['nakheel-noc', 'Nakheel', 'Master-developer NOC for works in Nakheel communities.'],
  ['dewa-approval', 'DEWA', 'Electricity and water connection and load approvals for fit-outs.'],
  ['jafza-noc', 'JAFZA', 'NOC for fit-out works in Jebel Ali Free Zone.'],
  ['dubai-south-approval', 'Dubai South', 'Fit-out and modification approvals in Dubai South.'],
  ['concordia-noc', 'Concordia', 'NOC for works in buildings managed by Concordia.'],
].map(([slug, label, summary], i) => ({
  ...approvalPages.find((p) => p.slug === slug),
  label,
  summary,
  href: `/approvals/${slug}/`,
  featured: i < 7, // shown in the footer; the rest are on the approvals list page
}));

// Authority tags in approvals.js → the approval page they link to (tags not listed stay plain text).
const TAG_PAGES = {
  'DM Food Control': 'dm-food-control-approval',
  'DM Food Truck Approval': 'dm-food-control-approval',
  'Foodwatch Registration': 'dm-food-control-approval',
  'Dubai Civil Defense': 'civil-defense-approval',
  Trakhees: 'trakhees-permits',
  'Trakhees Temporary Kiosk Permit': 'trakhees-permits',
  'Dubai Municipality': 'dubai-municipality-approval',
  DDA: 'dda-approval',
  DSO: 'dso-approval',
  'Dubai Silicon Oasis': 'dso-approval',
  'Dubai Holding': 'dubai-holding-approval',
  'Dubai Holding Permit': 'dubai-holding-approval',
  DEWA: 'dewa-approval',
  Nakheel: 'nakheel-noc',
  JAFZA: 'jafza-noc',
  'Dubai South': 'dubai-south-approval',
  Concordia: 'concordia-noc',
};

export function approvalTagHref(name) {
  const slug = TAG_PAGES[name];
  return slug ? `/approvals/${slug}/` : null;
}
