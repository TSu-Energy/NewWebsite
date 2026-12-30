// Each pair gives the English copy first, followed by Simplified Chinese.
export const topics = {
  batteries: {
    title: ['Battery systems and modelling', '电池系统与建模'],
    lead: [
      'Use cell tests and pack models to investigate overheating and assess when the battery management system should raise an alert.',
      '结合电芯测试与电池包仿真，分析异常温升的原因，评估电池管理系统应在何时发出预警。',
    ],
    steps: [
      [
        ['Reconstruct the operating conditions', '还原运行工况'],
        [
          'Gather the cell specifications, pack layout and cooling configuration. Align current, voltage and temperature readings with the alarm log.',
          '整理电芯规格、电池包布局和冷却方式。按时间对齐电流、电压、温度数据与报警记录。',
        ],
      ],
      [
        ['Compare the model with tests', '用实测数据检验模型'],
        [
          'Compare simulated and measured temperatures at each sensor. Check whether the model captures where and when the pack heats up.',
          '逐个测点对比仿真温度与实测温度，检查模型能否还原温升出现的位置和时间。',
        ],
      ],
      [
        ['Review warning thresholds', '评估预警阈值'],
        [
          'Replay normal cycles and recorded faults under different alert settings. Compare warning times, missed events and false alarms.',
          '在不同预警设置下回放正常循环与故障记录，对比预警提前量、漏报和误报情况。',
        ],
      ],
    ],
    question: ['Can we start with pack-level data alone?', '只有电池包总数据，能开始分析吗？'],
    answer: [
      'Pack data can reveal when an anomaly began. To locate its origin, add cell voltages, sensor locations and local temperature readings where available.',
      '可以先用整包数据判断异常从何时开始。若要定位异常源，还需尽量补充单体电压、温度传感器位置和各测点读数。',
    ],
  },

  industries: {
    title: ['Low-carbon industrial parks', '数字化低碳园区'],
    lead: [
      'Connect tenant and shared utility records to see where the park uses energy and which upgrades deserve investment first.',
      '汇总入驻企业和公用设施的用能数据，找出园区能耗集中在哪些环节，判断哪些改造项目值得优先投入。',
    ],
    steps: [
      [
        ['Map the meters', '梳理计量关系'],
        [
          'Mark the main meters, tenant meters and shared facilities on a site plan. Record which buildings each meter serves.',
          '在园区平面图上标出总表、企业分表和公用设施，注明每块表计覆盖的建筑和设备。',
        ],
      ],
      [
        ['Establish a baseline', '建立用能与排放基线'],
        [
          'Reconcile meter readings with utility bills for the same period. Separate tenant consumption from shared services such as central cooling.',
          '将同一周期的抄表记录与能源账单核对，区分企业自用能耗与集中供冷等公共能耗。',
        ],
      ],
      [
        ['Test one upgrade', '选一个项目做试点'],
        [
          'Choose one building or process. Compare upgrade costs, likely savings and the effect on operations before expanding across the park.',
          '先选一栋楼或一道工序试点，比较改造成本、预期节能量和对生产的影响，再决定是否推广到全园区。',
        ],
      ],
    ],
    question: ['What if several tenants share a meter?', '多家企业共用一块表，能耗怎么分？'],
    answer: [
      'Keep the shared reading as a separate total. Document any allocation by floor area, operating hours or output, and label the resulting shares as estimates.',
      '保留共用表的实测总量。若按面积、运行时长或产量分摊，记录分摊依据，并将各企业的分摊值标为估算数据。',
    ],
  },

  labs: {
    title: ['Laboratories and certification bodies', '实验室与认证机构'],
    lead: [
      'Follow a sample from booking to the final report and identify where scheduling or data entry slows the lab down.',
      '沿着样品从预约到出具报告的流程，找出设备排期和人工录入中最耗时的环节。',
    ],
    steps: [
      [
        ['Choose a routine test', '选取常规检测项目'],
        [
          'Prepare a sample order, the current test method and a completed report. Mark each handover between staff or instruments.',
          '准备一份委托单、现行检测方法和一份已完成的报告，标出样品在人员或仪器之间的交接环节。',
        ],
      ],
      [
        ['Plan instrument time', '安排仪器与任务'],
        [
          'List the equipment, duration and prerequisites for each task. Identify which tests can run in parallel and where a queue forms.',
          '列出各项任务所需设备、耗时和前置条件，区分可以并行的检测与需要排队等候的环节。',
        ],
      ],
      [
        ['Trace results to the sample', '核对样品与报告'],
        [
          'Match the sample ID in the instrument export to the report. Check units, calculations and the link back to the original readings.',
          '用样品编号关联仪器导出文件和检测报告，核对单位与计算过程，确认报告结果可追溯到原始读数。',
        ],
      ],
    ],
    question: ['Do all instruments need a live connection?', '试点时需要把所有仪器都联网吗？'],
    answer: [
      'Start with an export from one instrument and a report that an engineer has already checked. This lets you test the data mapping before planning a live connection.',
      '可以先用一台仪器的导出文件和一份工程师已复核的报告，验证字段对应关系，再评估实时接入的需求。',
    ],
  },

  trade: {
    title: ['Sustainability support for exporters', '跨境贸易绿色服务'],
    lead: [
      'Turn a buyer’s sustainability questionnaire into a clear list of records for your factory, suppliers and export team.',
      '从海外客户的可持续发展问卷入手，明确工厂、供应商和外贸团队各自需要准备哪些材料。',
    ],
    steps: [
      [
        ['Clarify the request', '确认客户要求'],
        [
          'Bring the original questionnaire, destination market and product list. Separate company disclosures from requests about a particular factory or product.',
          '准备客户原始问卷、目的市场和产品清单，区分企业层面的信息披露、工厂数据和单项产品要求。',
        ],
      ],
      [
        ['Match evidence to each item', '逐项匹配证明材料'],
        [
          'Check which questions existing certificates, energy bills and supplier declarations answer. Compare the sites, dates and products each document covers.',
          '逐项核对现有证书、能源账单和供应商声明能回答哪些问题，确认材料覆盖的工厂、时间和产品范围。',
        ],
      ],
      [
        ['Plan the response', '安排补件和回复'],
        [
          'Assign an owner and due date to each gap. Ask the buyer to confirm the format and any need for independent verification before commissioning work.',
          '为每项缺失材料指定负责人和完成日期。委托第三方之前，先向客户确认材料格式及是否需要独立核验。',
        ],
      ],
    ],
    question: ['Can we reuse a sustainability report for a product enquiry?', '客户询问产品碳足迹，可以直接提交企业可持续发展报告吗？'],
    answer: [
      'A company report can provide context. For a product footprint, check whether you also have the production volume, material inputs and energy use for that product.',
      '企业报告可作为背景材料。针对具体产品的碳足迹，还要核对是否有该产品对应的产量、原料投入和用能记录。',
    ],
  },

  'ts-cloud': {
    title: ['TSu Cloud', '天苏云'],
    lead: [
      'Bring energy use, emissions and ESG records together to compare sites and assess the cost of cutting emissions.',
      '集中管理能耗、排放与 ESG 数据，比较各基地的表现，测算不同减排方案的成本。',
    ],
    steps: [
      [
        ['Set the reporting scope', '确定核算范围'],
        [
          'Choose a reporting period and list the sites, equipment and energy sources it covers. Identify who maintains each record.',
          '选定报告周期，列出纳入核算的基地、设备和能源种类，明确每项数据由谁维护。',
        ],
      ],
      [
        ['Check the emissions inventory', '核对碳排放清单'],
        [
          'Match electricity and fuel records to the relevant emission factors. Keep the units, source and year of each factor alongside the calculation.',
          '为用电量、燃料消耗量匹配相应的排放因子，在核算记录中保留因子的单位、来源和年份。',
        ],
      ],
      [
        ['Compare reduction options', '比较减排方案'],
        [
          'Use the same baseline to compare expected emissions cuts, capital costs and operating savings. Flag assumptions that could change the order of priorities.',
          '在同一基线下比较各方案的预期减排量、初始投入和运行费用节省额，标出可能改变项目排序的关键假设。',
        ],
      ],
    ],
    question: ['How should we compare sites with different production volumes?', '不同基地的产量差异很大，如何比较？'],
    answer: [
      'Compare total emissions alongside emissions per unit of output. Use consistent product definitions, units and reporting periods across sites.',
      '同时查看排放总量和单位产品排放量。比较前，统一各基地的产品口径、计量单位和报告周期。',
    ],
  },

  'ts-pass': {
    title: ['TSu Pass', '绿境通'],
    lead: [
      'Organise factory and shipment data so producers, exporters and importers can review the same product emissions figures.',
      '将工厂生产记录与出口货物关联，让生产商、出口商和进口商能核对同一组产品排放数据。',
    ],
    steps: [
      [
        ['Identify the production route', '确认生产工艺'],
        [
          'Enter the manufacturer, factory type and product category. Compare the suggested process with the actual production line.',
          '填写生产商、工厂类型与产品类别，逐项核对系统识别的工艺流程是否符合实际产线。',
        ],
      ],
      [
        ['Match inputs to output', '核对投入与产出'],
        [
          'Gather material consumption, fuel use, electricity and output for the same period. Review the units and emission factors selected for each source.',
          '汇总同期原料消耗、燃料用量、用电量和产品产量，核对各排放源的计量单位及选用的排放因子。',
        ],
      ],
      [
        ['Check the shipment record', '复核出口货物信息'],
        [
          'Link each shipment to the relevant factory and product. Reconcile quantities with shipping records before sharing the draft report with the importer.',
          '将每批货物关联到对应工厂和产品，对照发货单复核数量，再把报告草稿交给进口商确认。',
        ],
      ],
    ],
    question: ['What if the same product comes from several factories?', '同一种产品来自多家工厂，数据怎么整理？'],
    answer: [
      'Keep separate records for each factory and production route. Use batch numbers to match the quantities in a shipment to the correct production records.',
      '按工厂和生产工艺分别建档，再通过批次号，将每批发货数量对应到各自的生产记录。',
    ],
  },

  'ai-tool': {
    title: ['AI report assistant', 'AI 报告助笔工具'],
    lead: [
      'Use a reviewed template and test results to draft a technical report that an engineer can check against the original data.',
      '根据已审核的模板和检测结果起草技术报告，方便工程师逐项对照原始数据复核。',
    ],
    steps: [
      [
        ['Prepare a reference report', '准备报告样例'],
        [
          'Choose an approved template and a completed example with sensitive details removed. Mark fixed wording and fields that change between samples.',
          '选取已批准的模板和一份脱敏后的报告样例，标明固定表述和随样品变化的字段。',
        ],
      ],
      [
        ['Connect results to the template', '匹配检测数据与模板'],
        [
          'Map sample IDs, measured values and units to their places in the report. Identify which findings an engineer must supply.',
          '将样品编号、测量值和单位对应到报告中的具体位置，明确哪些检测结论需要工程师提供。',
        ],
      ],
      [
        ['Review the draft', '复核报告草稿'],
        [
          'Compare the draft with the source tables and charts. Check rounding, exceptions and whether the written conclusions match the results.',
          '对照原始表格与图表检查草稿，重点复核数值修约、异常情况和文字结论是否与检测结果一致。',
        ],
      ],
    ],
    question: ['What happens if a required measurement is missing?', '缺少一项关键测量值怎么办？'],
    answer: [
      'Mark the field as pending and ask the engineer responsible for the test to check the source record. Leave any conclusion that depends on it open.',
      '将该字段标为待核实，请负责检测的工程师回查原始记录。依赖该数值的结论暂不填写。',
    ],
  },
};
