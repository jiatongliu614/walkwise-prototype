const state = {
  screen: "home",
  history: [],
  scrollPositions: {},
  selectedAlert: "primary",
  language: "en",
  safetyMode: true,
  minutesLeft: 18,
  secondaryMinutesLeft: 12,
  reportCount: 2,
  userReport: null,
  livePosition: null,
  reportPoints: null,
  locationWatchId: null,
  locationStatusKey: "mockPosition",
  locationDetailKey: "simulatedDistances",
  mapZoom: 1,
  routeMapZoom: 1,
  routeChoice: "main",
  routeActive: false,
  routeDestination: "library",
  routeDestinationLabel: null,
  routePreferences: [],
  routeLabelTimer: null,
  routeUpdateTimer: null,
  distances: {
    primary: 250,
    secondary: 180,
  },
  draft: {
    category: "Aggressive shouting",
    status: "Happening now",
    movement: "Fixed area",
    urgency: "Concerning but not immediate danger",
  },
};

const translations = {
  en: {
    documentTitle: "WalkWise Prototype",
    htmlLang: "en",
    screenTitles: {
      home: "Around you",
      details: "Report details",
      route: "Route options",
      report: "Share update",
      receipt: "Report received",
      actions: "Options",
      trust: "Privacy and trust",
    },
    screenHeadings: {
      home: "Reports around you",
      route: "Choose a walking option",
      report: "What did you observe?",
      receipt: "Thanks. Your report was added.",
      actions: "Options to consider",
      trust: "Privacy-first safety sharing",
    },
    static: {
      placeStation: "Station",
      placeLibrary: "Library",
      placeSecurity: "Security",
      placeBusStop: "Bus stop",
      placeUnderpass: "Underpass",
      placeOpenPlaza: "Open plaza",
      legendYou: "You",
      legendRepeated: "Repeated",
      legendUnverified: "Unverified",
      statusReports: "Reports",
      statusClosest: "Closest",
      statusConfirmed: "Confirmed",
      statusConfirmedValue: "1 area",
      activeRouteEyebrow: "Active route",
      activeRouteCopy: "Route comparison is saved. You can resume it from Home.",
      resumeRouteButton: "Resume route",
      nearbyReportsEyebrow: "Nearby reports",
      primaryCollapsedTitle: "Campus Walk alert",
      primaryPill: "Confirmed nearby",
      primaryFeedTitle: "Reports near Campus Walk",
      primaryFeedCopyRest: " from you. Several recent reports are clustered in a general area, not an exact spot.",
      whyShown: "Why shown",
      primaryWhy: "3 separate reports",
      lastReport: "Last report",
      primaryLast: "4 min ago",
      viewActionOptionsButton: "Action options",
      compareRoutesButton: "Compare routes",
      routeOptionsButton: "Route options",
      detailsButton: "Details",
      hideDetail: "Hide detail",
      secondaryCollapsedTitle: "Bus loop alert",
      secondaryPill: "Unverified",
      secondaryFeedTitle: "Report near Bus loop entrance",
      secondaryFeedCopy: "One structured report is visible while it waits for confirmation.",
      secondaryWhy: "1 report so far",
      secondaryLast: "6 min ago",
      detailCategoryLabel: "Category",
      detailConfidenceLabel: "Confidence",
      detailAgeLabel: "Age",
      detailExpiryLabel: "Expiry",
      reportTimeline: "Report timeline",
      reportUpdateButton: "Report update",
      routePlanningEyebrow: "Route planning",
      mainRoadOption: "Route around report area",
      mainRoadCopy: "About 7 min. Uses more open public paths and stays farther from the report area.",
      recommendedBadge: "Recommended",
      directPath: "Shorter comparison",
      directPathCopy: "About 5 min. A more direct path shown only for comparison.",
      lessContextBadge: "Compare only",
      routeLimitTitle: "Route guidance limit",
      routeLimitCopy: "These are route options around reported areas, not guarantees of safety.",
      routeTrustButton: "How route guidance works",
      emergencyHelpTitle: "Need help now?",
      emergencyHelpCopy: "If this feels immediate, use emergency help. This prototype will not place a real call.",
      emergencyCallButton: "Call 000",
      seeSafetyOptions: "See safety options",
      tripSetupTitle: "Trip",
      tripFromLabel: "From",
      tripFromValue: "Your current location",
      tripToLabel: "To",
      destinationSearchPlaceholder: "Search destination",
      setDestinationButton: "Set",
      destinationRecentLabel: "Recent places",
      destinationLibrary: "Library",
      destinationStation: "Station",
      destinationBusStop: "Bus stop",
      destinationSecurity: "Security",
      destinationCustom: "Destination",
      routePreferenceTitle: "Route focus",
      routePreferenceCopy: "Optional priorities can adjust the suggested route.",
      routeDefaultCopy: "No extra priority selected. Showing the suggested route around the report area.",
      routeOptimisingPrefix: "Prioritising:",
      combinedRouteLabel: "Combined route",
      suggestedRouteLabel: "Suggested route",
      routeSummaryDefault: "Suggested route around the current report area",
      routeSummaryCombined: "Combines the selected focus points",
      routeSummaryDirect: "Shorter comparison route",
      routeReasonDefault: "Keeps more distance from the current report area.",
      routeReasonStaffed: "Keeps staffed or well-marked places visible where they fit the route.",
      routeReasonMain: "Uses larger paths where the mock map marks main roads.",
      routeReasonTransit: "Keeps Station and Bus stop options visible nearby.",
      routeReasonDirect: "Shows a shorter path for context; the suggested route keeps more space around reports.",
      routeReasonDestination: "Destination stays set to {destination}.",
      prefStaffed: "Staffed help",
      prefStaffedShort: "Staffed",
      prefMainRoads: "Main roads",
      prefMainRoadsShort: "Main road",
      prefTransit: "Transit nearby",
      prefTransitShort: "Transit",
      anonymousReportEyebrow: "Anonymous structured report",
      categoryLegend: "Category",
      statusLegend: "Status",
      movementLegend: "Movement",
      urgencyLegend: "Urgency",
      userUpdateEyebrow: "Your update",
      userReportActiveTitle: "Your anonymous update is visible nearby.",
      userReportActiveCopy: "{category}. Approximate area only; it expires automatically.",
      userReportClearedTitle: "Marked no longer visible.",
      userReportClearedCopy: "This update has been marked no longer visible.",
      userReportWithdrawnTitle: "Update withdrawn.",
      userReportWithdrawnCopy: "This update has been closed.",
      correctionTitle: "Need to correct it?",
      correctionCopy: "If the situation changed or this was sent by mistake, choose one option below.",
      correctionLockedCopy: "This update has been closed.",
      markNoLongerVisibleButton: "No longer visible",
      withdrawUpdateButton: "Withdraw update",
      submitMockReport: "Submit update",
      reportReceivedEyebrow: "Report received",
      receiptCopy: "Received. Thank you for the update.",
      viewAlertsButton: "View alerts",
      anotherReportButton: "Another report",
      suggestedOptionsEyebrow: "Suggested options",
      reportedAreasAvoided: "reported areas avoided",
      routeCardCopy: "Compare a basic route around the report area with a shorter direct route.",
      suggestionOpenRouteTitle: "Consider a more public path",
      suggestionOpenRouteCopy: "Busier, open paths can be easier to assess.",
      suggestionRouteDetail: "Open route comparison if you want to check options before deciding.",
      suggestionStaffedTitle: "Head toward a staffed place",
      suggestionStaffedCopy: "Station, library, security desk, or reception if helpful.",
      suggestionPauseTitle: "Pause if the signal is unclear",
      suggestionPauseCopy: "Waiting or reassessing may be better than rushing.",
      noSafeRouteTitle: "No safe-route promise",
      noSafeRouteCopy: "The app can highlight options that avoid currently reported risks, but it never guarantees that any route is safe.",
      callEmergency: "If there is immediate danger, call 000",
      privacyTrustEyebrow: "Privacy and trust",
      trustNoProfilesTitle: "Situation, not identity",
      trustNoProfilesCopy: "Alerts keep the category and approximate area, not names, photos, or exact positions.",
      trustMovementTitle: "Your choice is not broadcast",
      trustMovementCopy: "Checking, waiting, or changing route is not shown back to reporters.",
      trustTemporaryTitle: "Old alerts step back",
      trustTemporaryCopy: "Time-limited reports leave the map so old information does not keep steering decisions.",
      trustNoThreadsTitle: "No comment feed",
      trustNoThreadsCopy: "Fixed categories keep updates useful without comments, labels, or speculation.",
      calmDecisionsTitle: "Support, not instruction",
      calmDecisionsCopy: "WalkWise gives nearby context and options. You choose the next step.",
      navHome: "Home",
      navReport: "Report",
      navTrust: "Trust",
    },
    aria: {
      appPrototype: "WalkWise prototype",
      mobilePrototype: "Mobile app prototype",
      goBack: "Go back",
      toggleAlerts: "Toggle nearby alerts",
      mockMap: "Mock map showing approximate alert area",
      yourApproxLocation: "Your approximate location",
      mapZoomControls: "Map zoom controls",
      zoomIn: "Zoom in map",
      zoomOut: "Zoom out map",
      nearbyAlertList: "Nearby alert list",
      mockRouteMap: "Mock route map",
      closeAlertPreview: "Close alert preview",
      prototypeNavigation: "Prototype navigation",
      prototypeNotes: "Prototype notes",
      displayLanguage: "Display language",
      useLiveLocation: "Use live location",
      refreshLiveLocation: "Refresh live location",
      yourRecentUpdate: "Your recent update",
      primaryMapAlert: "Show Campus Walk report, approximately {distance} away",
      secondaryMapAlert: "Show Bus loop entrance report, approximately {distance} away",
    },
    safety: {
      on: "Alerts on",
      off: "Alerts off",
      compactOn: "On",
      compactOff: "Off",
    },
    location: {
      mockPosition: "Mock position",
      simulatedDistances: "Simulated distances",
      liveLocation: "Live location",
      localOnly: "Local only",
      unavailable: "Unavailable",
      browserBlocked: "Browser blocked",
      requesting: "Requesting",
      browserPrompt: "Browser prompt",
      permissionOff: "Permission off",
      usingSimulatedDistances: "Using simulated distances",
      updatesPaused: "Updates paused",
      locationPaused: "Location paused",
      alertsOff: "Alerts off",
    },
    homeHints: {
      paused: ["Alerts are paused.", "Nearby reports are hidden."],
      veryClose: ["A report is very close by.", "The map shows the general area."],
      nearby: ["A report is nearby.", "Distances are approximate."],
      default: ["Reports show general areas, not exact spots.", ""],
    },
    alertDetails: {
      primary: {
        pill: "Confirmed nearby",
        title: "Campus Walk report",
        previewTitle: "Reports near Campus Walk",
        previewCopy: "Several recent reports are clustered in a general area near Campus Walk.",
        summary: "Several recent reports are clustered in a general area near Campus Walk. Exact report locations are not shown.",
        category: "Following or harassing pedestrians",
        confidence: "3 independent reports",
        age: "Latest report 4 min ago",
        timeline: [
          ["7:24 PM", "First structured report created an unverified alert."],
          ["7:31 PM", "Independent confirmation increased confidence."],
          ["7:38 PM", "Third report extended the alert window."],
        ],
      },
      secondary: {
        pill: "Unverified report",
        title: "Bus loop entrance report",
        previewTitle: "Report near Bus loop entrance",
        previewCopy: "One structured report is visible while it waits for confirmation.",
        summary: "One structured report was submitted near the bus loop entrance. It stays separate until another independent report confirms it.",
        category: "Aggressive shouting",
        confidence: "1 report, not yet confirmed",
        age: "Latest report 6 min ago",
        timeline: [
          ["7:36 PM", "First structured report created an unverified alert."],
          ["Now", "No independent confirmation has arrived yet."],
        ],
      },
    },
    sidePanel: {
      home: {
        eyebrow: "Nearby awareness",
        title: "Help walkers notice nearby risks earlier.",
        copy: "WalkWise shows temporary community reports as approximate areas, so students can decide whether to keep walking, wait, or choose another path.",
        bullets: [
          "Built for students and pedestrians walking alone or after dark.",
          "Focuses on temporary walking decisions, not permanent incident records.",
          "Keeps exact locations and identities out of the public view.",
        ],
        metricLabel: "Prototype question",
        metric: "Can an early alert help someone make a calmer walking decision?",
      },
      details: {
        eyebrow: "Confidence and expiry",
        title: "Show useful context without pretending certainty.",
        copy: "The details screen keeps the alert temporary and careful: one report is a signal, while repeated independent reports can raise confidence.",
        bullets: [
          "Category, timing, confidence, and expiry stay visible.",
          "Exact reporter location and identity stay hidden.",
          "Older alerts step back instead of lingering on the map.",
        ],
        metricLabel: "Design tension",
        metric: "Useful enough to act on, limited enough to avoid overclaiming.",
      },
      route: {
        eyebrow: "Walking options",
        title: "Compare paths without promising a safe route.",
        copy: "The route screen shows how a report could influence walking options while keeping the final choice with the user.",
        bullets: [
          "The user still chooses the destination.",
          "Options prefer public or staffed areas where possible.",
          "No route is described as guaranteed safe.",
        ],
        metricLabel: "Product boundary",
        metric: "Route comparison is decision support, not real navigation.",
      },
      report: {
        eyebrow: "Structured report",
        title: "Share an update without opening a rumour channel.",
        copy: "The report form uses fixed categories instead of open text, photos, comments, or identity labels.",
        bullets: [
          "Reduces false accusations, panic, and misuse.",
          "Keeps submission fast enough for a walking moment.",
          "Reporter cannot see who was alerted or who changed route.",
        ],
        metricLabel: "Trust question",
        metric: "Can a limited form still feel useful enough to report?",
      },
      receipt: {
        eyebrow: "After reporting",
        title: "Confirm the update without exposing system reach.",
        copy: "The receipt gives honest users a way to correct an update while hiding signals that could be gamed.",
        bullets: [
          "The reporter sees only that the update was received.",
          "Withdraw supports mistakes.",
          "No longer visible handles changing situations.",
        ],
        metricLabel: "Trust detail",
        metric: "Enough feedback to recover from mistakes, not enough to manipulate alerts.",
      },
      actions: {
        eyebrow: "Calm options",
        title: "Offer options, not orders.",
        copy: "This screen gives next steps in a cautious tone, so the alert does not become panic or a false sense of certainty.",
        bullets: [
          "Consider a public path.",
          "Head toward a staffed place.",
          "Wait or reassess if the signal is unclear.",
        ],
        metricLabel: "Product boundary",
        metric: "WalkWise gives context and options, not a safety guarantee.",
      },
      trust: {
        eyebrow: "Privacy and trust",
        title: "Share less information, for less time.",
        copy: "The trust screen explains why WalkWise avoids exact locations, public identities, comments, and permanent reports.",
        bullets: [
          "Reporters are not named.",
          "Receivers' reactions stay private.",
          "Time-limited alerts reduce old information steering decisions.",
        ],
        metricLabel: "Next test",
        metric: "Check whether this privacy trade-off feels clear and trustworthy.",
      },
    },
    receiptLabels: {
      category: "Category",
      status: "Status",
      movement: "Movement",
      urgency: "Urgency",
      visibility: "Visibility",
      visibilityValue: "Anonymous, approximate, expires automatically",
    },
    values: {
      "Aggressive shouting": "Aggressive shouting",
      "Following or harassment": "Following or harassment",
      "Blocking path": "Blocking path",
      "Fight or assault": "Fight or assault",
      "Dangerous object": "Dangerous object",
      "Vehicle or scooter hazard": "Vehicle / scooter risk",
      "Happening now": "Now",
      "Happened recently": "Recent",
      "No longer visible": "Gone",
      "Fixed area": "Fixed",
      "Moving slowly": "Moving",
      Unknown: "Unknown",
      "Concerning but not immediate danger": "Concerning, not immediate danger",
      "I feel unsafe nearby": "I feel unsafe nearby",
      "Someone may be in immediate danger": "Someone may be in immediate danger",
    },
    toasts: {
      liveLocationUsed: "Live location used locally for this prototype.",
      locationUnavailable: "Location is not available in this browser.",
      keepingMockLocation: "Keeping mock location mode.",
      alertsOn: "Nearby alerts are on.",
      alertsPaused: "Nearby alerts are paused.",
      routeSelected: "Route option saved. You can resume it from Home.",
      emergencyDemo: "Prototype only: this would open an emergency call flow.",
      mockReportAdded: "Update received.",
    },
    expiry: (minutes) => `${minutes} min left`,
    approximate: (distance) => `Approx. ${distance}`,
  },
  zh: {
    documentTitle: "WalkWise 原型",
    htmlLang: "zh-CN",
    screenTitles: {
      home: "附近情况",
      details: "报告详情",
      route: "路线选择",
      report: "提交更新",
      receipt: "报告已收到",
      actions: "行动选项",
      trust: "隐私与信任",
    },
    screenHeadings: {
      home: "你附近的报告",
      route: "选择一个步行方案",
      report: "你看到了什么？",
      receipt: "谢谢，报告已添加。",
      actions: "可以考虑的做法",
      trust: "隐私先行，提醒克制",
    },
    static: {
      placeStation: "车站",
      placeLibrary: "图书馆",
      placeSecurity: "安保",
      placeBusStop: "公交站",
      placeUnderpass: "地下通道",
      placeOpenPlaza: "开放广场",
      legendYou: "你",
      legendRepeated: "多次报告",
      legendUnverified: "待确认",
      statusReports: "报告",
      statusClosest: "最近",
      statusConfirmed: "已确认",
      statusConfirmedValue: "1 个区域",
      activeRouteEyebrow: "当前路线",
      activeRouteCopy: "路线比较已保留，可以从首页直接继续查看。",
      resumeRouteButton: "继续查看路线",
      nearbyReportsEyebrow: "附近报告",
      primaryCollapsedTitle: "Campus Walk 提醒",
      primaryPill: "附近已确认",
      primaryFeedTitle: "Campus Walk 附近报告",
      primaryFeedCopyRest: "。多条近期报告集中在一个大致区域，不显示精确地点。",
      whyShown: "显示原因",
      primaryWhy: "3 条独立报告",
      lastReport: "最近报告",
      primaryLast: "4 分钟前",
      viewActionOptionsButton: "行动选项",
      compareRoutesButton: "比较路线",
      routeOptionsButton: "路线选择",
      detailsButton: "详情",
      hideDetail: "收起详情",
      secondaryCollapsedTitle: "Bus loop 提醒",
      secondaryPill: "待确认",
      secondaryFeedTitle: "Bus loop 入口附近报告",
      secondaryFeedCopy: "目前只有一条结构化报告，正在等待更多确认。",
      secondaryWhy: "目前 1 条报告",
      secondaryLast: "6 分钟前",
      detailCategoryLabel: "类别",
      detailConfidenceLabel: "可信度",
      detailAgeLabel: "时间",
      detailExpiryLabel: "失效",
      reportTimeline: "报告时间线",
      reportUpdateButton: "补充报告",
      routePlanningEyebrow: "路线规划",
      mainRoadOption: "绕开报告区域的路线",
      mainRoadCopy: "约 7 分钟。走更开阔的公共路线，并离报告区域更远。",
      recommendedBadge: "建议查看",
      directPath: "靠近报告区的直接路线",
      directPathCopy: "约 5 分钟。更短，但会更靠近当前报告区域。",
      lessContextBadge: "信息较少",
      routeLimitTitle: "路线提示边界",
      routeLimitCopy: "这里展示的是绕开报告区域的路线选择，不是安全保证。",
      routeTrustButton: "路线提示如何运作",
      emergencyHelpTitle: "需要立即求助吗？",
      emergencyHelpCopy: "如果情况已经很紧急，直接使用紧急求助。这个原型不会真的拨号。",
      emergencyCallButton: "一键报警",
      seeSafetyOptions: "查看行动选项",
      tripSetupTitle: "行程",
      tripFromLabel: "出发",
      tripFromValue: "你当前的位置",
      tripToLabel: "到达",
      destinationSearchPlaceholder: "输入目的地",
      setDestinationButton: "设置",
      destinationRecentLabel: "最近地点",
      destinationLibrary: "图书馆",
      destinationStation: "车站",
      destinationBusStop: "公交站",
      destinationSecurity: "安保点",
      destinationCustom: "目的地",
      routePreferenceTitle: "路线重点",
      routePreferenceCopy: "选择一个重点，WalkWise 会调整绕行建议。",
      routeOptimisingPrefix: "当前优先：",
      prefStaffed: "有人值守",
      prefStaffedShort: "值守点",
      prefMainRoads: "主路优先",
      prefMainRoadsShort: "主路",
      prefTransit: "靠近交通",
      prefTransitShort: "交通点",
      anonymousReportEyebrow: "匿名结构化报告",
      categoryLegend: "类别",
      statusLegend: "状态",
      movementLegend: "移动情况",
      urgencyLegend: "紧急程度",
      userUpdateEyebrow: "你的更新",
      userReportActiveTitle: "你的匿名更新已在附近显示。",
      userReportActiveCopy: "{category}。只显示大致区域，并会自动失效。",
      userReportClearedTitle: "已标记为不再可见。",
      userReportClearedCopy: "这条更新已标记为不再可见。",
      userReportWithdrawnTitle: "更新已撤回。",
      userReportWithdrawnCopy: "这条更新已关闭。",
      correctionTitle: "需要更正吗？",
      correctionCopy: "如果情况变化，或这条更新提交错了，可以选择下面一个选项。",
      correctionLockedCopy: "这条更新已关闭。",
      markNoLongerVisibleButton: "不再可见",
      withdrawUpdateButton: "撤回更新",
      submitMockReport: "提交更新",
      reportReceivedEyebrow: "报告已收到",
      receiptCopy: "已收到，谢谢你的更新。",
      viewAlertsButton: "查看提醒",
      anotherReportButton: "再报一条",
      suggestedOptionsEyebrow: "建议选项",
      reportedAreasAvoided: "个报告区域已避开",
      routeCardCopy: "比较一条绕开报告区域的基础路线和一条更短的直接路线。",
      suggestionOpenRouteTitle: "考虑更公开的路线",
      suggestionOpenRouteCopy: "更繁忙、开阔的路可能更容易判断。",
      suggestionRouteDetail: "如果想先看选择，可以打开路线比较再决定。",
      suggestionStaffedTitle: "走向有人值守的地点",
      suggestionStaffedCopy: "如果需要，可以去车站、图书馆、安保台或前台。",
      suggestionPauseTitle: "如果信息不清楚，先暂停",
      suggestionPauseCopy: "等待或重新判断，可能比匆忙继续更合适。",
      noSafeRouteTitle: "不承诺安全路线",
      noSafeRouteCopy: "应用可以提示避开当前报告风险的选择，但不会保证任何路线绝对安全。",
      callEmergency: "如有即时危险，请拨打 000",
      privacyTrustEyebrow: "隐私与信任",
      trustNoProfilesTitle: "看到的是情况，不是个人",
      trustNoProfilesCopy: "提醒保留类别和大致区域，不标出姓名、照片或精确位置。",
      trustMovementTitle: "你的选择不会被回传",
      trustMovementCopy: "查看、等待或换路线，都不会显示给报告者。",
      trustTemporaryTitle: "旧提醒会退场",
      trustTemporaryCopy: "限时报告会离开地图，避免旧信息一直影响判断。",
      trustNoThreadsTitle: "没有评论区",
      trustNoThreadsCopy: "固定类别让更新保持有用，减少评论、标签和猜测。",
      calmDecisionsTitle: "帮助判断，不替你决定",
      calmDecisionsCopy: "WalkWise 提供附近背景和可选路线，下一步由你决定。",
      navHome: "首页",
      navReport: "报告",
      navTrust: "信任",
    },
    aria: {
      appPrototype: "WalkWise 原型",
      mobilePrototype: "手机应用原型",
      goBack: "返回",
      toggleAlerts: "切换附近提醒",
      mockMap: "显示大致提醒区域的模拟地图",
      yourApproxLocation: "你的大致位置",
      mapZoomControls: "地图缩放控制",
      zoomIn: "放大地图",
      zoomOut: "缩小地图",
      nearbyAlertList: "附近提醒列表",
      mockRouteMap: "模拟路线地图",
      closeAlertPreview: "关闭提醒预览",
      prototypeNavigation: "原型导航",
      prototypeNotes: "原型说明",
      displayLanguage: "展示语言",
      useLiveLocation: "使用实时位置",
      refreshLiveLocation: "刷新实时位置",
      yourRecentUpdate: "你的近期更新",
      primaryMapAlert: "查看 Campus Walk 报告，约 {distance}",
      secondaryMapAlert: "查看 Bus loop 入口报告，约 {distance}",
    },
    safety: {
      on: "提醒开启",
      off: "提醒关闭",
      compactOn: "开",
      compactOff: "关",
    },
    location: {
      mockPosition: "模拟位置",
      simulatedDistances: "模拟距离",
      liveLocation: "实时位置",
      localOnly: "仅本机使用",
      unavailable: "不可用",
      browserBlocked: "浏览器已阻止",
      requesting: "请求中",
      browserPrompt: "等待浏览器授权",
      permissionOff: "权限未开启",
      usingSimulatedDistances: "使用模拟距离",
      updatesPaused: "更新已暂停",
      locationPaused: "位置已暂停",
      alertsOff: "提醒关闭",
    },
    homeHints: {
      paused: ["附近提醒已暂停。", "暂时隐藏附近报告。"],
      veryClose: ["有报告离你很近。", "地图显示的是大致区域。"],
      nearby: ["附近有一条报告。", "距离为估算值。"],
      default: ["报告只显示大致区域，不显示精确地点。", ""],
    },
    alertDetails: {
      primary: {
        pill: "附近已确认",
        title: "Campus Walk 报告",
        previewTitle: "Campus Walk 附近报告",
        previewCopy: "多条近期报告集中在 Campus Walk 附近的大致区域。",
        summary: "Campus Walk 附近有多条近期报告。系统不显示精确报告点或个人位置。",
        category: "跟随或骚扰行人",
        confidence: "3 条独立报告",
        age: "最近报告 4 分钟前",
        timeline: [
          ["7:24 PM", "第一条结构化报告生成待确认提醒。"],
          ["7:31 PM", "独立确认使可信度上升。"],
          ["7:38 PM", "第三条报告延长了提醒时间。"],
        ],
      },
      secondary: {
        pill: "待确认报告",
        title: "Bus loop 入口报告",
        previewTitle: "Bus loop 入口附近报告",
        previewCopy: "目前只有一条结构化报告，正在等待更多确认。",
        summary: "Bus loop 入口附近提交了一条结构化报告。在新的独立报告出现前，它会保持为待确认状态。",
        category: "攻击性喊叫",
        confidence: "1 条报告，尚未确认",
        age: "最近报告 6 分钟前",
        timeline: [
          ["7:36 PM", "第一条结构化报告生成待确认提醒。"],
          ["现在", "目前还没有独立确认。"],
        ],
      },
    },
    sidePanel: {
      home: {
        eyebrow: "首页流程",
        title: "先看地图，再看最需要处理的提醒。",
        copy: "首页用地图提供空间背景，用报告卡帮助做决定。红色已确认提醒默认展开，黄色待确认提醒保持简略，点开后再看细节。",
        bullets: [
          "点击地图点位会打开简短预览，而不是直接跳走。",
          "第一条已确认报告默认展开，也可以收起。",
          "每条提醒都有自己的倒计时，不把失效时间做成全局状态。",
        ],
        metricLabel: "原型边界",
        metric: "报告和距离均为模拟数据；实时位置只在浏览器本机使用。",
      },
      details: {
        eyebrow: "报告语境",
        title: "详情页解释用户选中的那一条报告。",
        copy: "详情页会根据用户选中的报告变化，所以 Campus Walk 和 Bus loop 不会看起来像同一个事件。",
        bullets: [
          "显示类别、报告数量、时间和失效倒计时。",
          "隐藏报告者身份和精确报告位置。",
          "用时间线说明可信度如何变化。",
        ],
        metricLabel: "隐私边界",
        metric: "不显示姓名、照片、评论或精确报告地点。",
      },
      route: {
        eyebrow: "路线界面",
        title: "路线是选择，不是承诺。",
        copy: "路线页让用户比较一条更开阔的选择和直接路线，同时保持谨慎语气。",
        bullets: [
          "可以从红色提醒、黄色提醒或地图预览进入。",
          "保留直接路线，用于对比。",
          "不宣称任何路线一定安全。",
        ],
        metricLabel: "决策支持",
        metric: "帮助用户比较选择，而不是制造恐慌。",
      },
      report: {
        eyebrow: "结构化更新",
        title: "让用户快速补充信息，但不打开传言入口。",
        copy: "报告流程只使用固定选项，减少自由文本滥用，也让提交更快。",
        bullets: [
          "没有自由文本框。",
          "没有图片上传或公开个人资料。",
          "报告者看不到谁收到了提醒。",
        ],
        metricLabel: "目标行为",
        metric: "用户应能在 20 秒内提交一条结构化更新。",
      },
      receipt: {
        eyebrow: "提交之后",
        title: "回执保持简短安静。",
        copy: "回执只告诉用户更新已收到，不展示背后的判断逻辑。",
        bullets: [
          "显示刚才提交的选项。",
          "提供简单更正入口。",
          "不暴露触达、路线或审核信号。",
        ],
        metricLabel: "产品规则",
        metric: "给用户足够的信息来纠错，不给人钻系统规则的空间。",
      },
      actions: {
        eyebrow: "行动选项",
        title: "提供冷静下一步，而不是命令用户。",
        copy: "行动页把建议写成可以考虑的选择，不写成强制命令或安全保证。",
        bullets: [
          "使用“考虑”“可能”等更柔和的表达。",
          "避免说任何路线绝对安全。",
          "把紧急电话保留为用户主动操作。",
        ],
        metricLabel: "语气目标",
        metric: "决策支持，不制造恐慌。",
      },
      trust: {
        eyebrow: "信任模型",
        title: "把隐私和防滥用做进产品，而不是只写在说明里。",
        copy: "信任页用用户能理解的话解释产品规则，把更详细的隐私说明放在首页之外。",
        bullets: [
          "使用大致位置判断附近提醒。",
          "实时位置不会展示给其他用户。",
          "报告是结构化、限时、受限制的。",
        ],
        metricLabel: "核心承诺",
        metric: "分享更少信息，展示更短时间，降低被误用的可能。",
      },
    },
    receiptLabels: {
      category: "类别",
      status: "状态",
      movement: "移动情况",
      urgency: "紧急程度",
      visibility: "可见性",
      visibilityValue: "匿名、大致区域、自动失效",
    },
    values: {
      "Aggressive shouting": "攻击性喊叫",
      "Following or harassment": "跟随或骚扰",
      "Blocking path": "阻挡通行",
      "Fight or assault": "打斗或袭击",
      "Dangerous object": "危险物品",
      "Vehicle or scooter hazard": "车辆/滑板车风险",
      "Happening now": "正在发生",
      "Happened recently": "刚刚发生",
      "No longer visible": "已看不到",
      "Fixed area": "固定区域",
      "Moving slowly": "缓慢移动",
      Unknown: "不确定",
      "Concerning but not immediate danger": "令人担心，但非即时危险",
      "I feel unsafe nearby": "我在附近感到不安全",
      "Someone may be in immediate danger": "可能有人正处于即时危险",
    },
    toasts: {
      liveLocationUsed: "已在本机使用实时位置更新距离。",
      locationUnavailable: "这个浏览器无法使用位置功能。",
      keepingMockLocation: "继续使用模拟位置模式。",
      alertsOn: "附近提醒已开启。",
      alertsPaused: "附近提醒已暂停。",
      routeSelected: "路线已保留，可以从首页继续查看。",
      emergencyDemo: "原型演示：这里会打开紧急报警流程，不会真的拨号。",
      mockReportAdded: "更新已收到。",
    },
    expiry: (minutes) => `剩 ${minutes} 分钟`,
    approximate: (distance) => `约 ${distance}`,
  },
};

function mergeTranslation(overrides) {
  const base = translations.en;
  return {
    ...base,
    ...overrides,
    screenTitles: { ...base.screenTitles, ...overrides.screenTitles },
    screenHeadings: { ...base.screenHeadings, ...overrides.screenHeadings },
    static: { ...base.static, ...overrides.static },
    aria: { ...base.aria, ...overrides.aria },
    safety: { ...base.safety, ...overrides.safety },
    location: { ...base.location, ...overrides.location },
    homeHints: { ...base.homeHints, ...overrides.homeHints },
    alertDetails: { ...base.alertDetails, ...overrides.alertDetails },
    receiptLabels: { ...base.receiptLabels, ...overrides.receiptLabels },
    values: { ...base.values, ...overrides.values },
    toasts: { ...base.toasts, ...overrides.toasts },
  };
}

translations.id = mergeTranslation({
  documentTitle: "Prototype WalkWise",
  htmlLang: "id",
  screenTitles: {
    home: "Di sekitar Anda",
    details: "Detail laporan",
    route: "Pilihan rute",
    report: "Kirim update",
    receipt: "Laporan diterima",
    actions: "Pilihan",
    trust: "Privasi dan kepercayaan",
  },
  screenHeadings: {
    home: "Laporan di sekitar Anda",
    route: "Pilih opsi berjalan",
    report: "Apa yang Anda lihat?",
    receipt: "Terima kasih. Laporan Anda ditambahkan.",
    actions: "Opsi untuk dipertimbangkan",
    trust: "Dirancang untuk mengurangi penyalahgunaan",
  },
  static: {
    placeStation: "Stasiun",
    placeLibrary: "Perpustakaan",
    placeSecurity: "Keamanan",
    placeBusStop: "Halte bus",
    placeUnderpass: "Terowongan",
    placeOpenPlaza: "Plaza terbuka",
    legendYou: "Anda",
    legendRepeated: "Berulang",
    legendUnverified: "Belum terverifikasi",
    statusReports: "Laporan",
    statusClosest: "Terdekat",
    statusConfirmed: "Terkonfirmasi",
    statusConfirmedValue: "1 area",
    nearbyReportsEyebrow: "Laporan sekitar",
    primaryCollapsedTitle: "Peringatan Campus Walk",
    primaryPill: "Terkonfirmasi dekat",
    primaryFeedTitle: "Laporan dekat Campus Walk",
    primaryFeedCopyRest: " dari Anda. Beberapa laporan terbaru terkumpul di area umum, bukan titik tepat.",
    whyShown: "Mengapa muncul",
    primaryWhy: "3 laporan terpisah",
    lastReport: "Laporan terbaru",
    primaryLast: "4 menit lalu",
    routeOptionsButton: "Pilihan rute",
    detailsButton: "Detail",
    hideDetail: "Sembunyikan detail",
    secondaryCollapsedTitle: "Peringatan Bus loop",
    secondaryPill: "Belum terverifikasi",
    secondaryFeedTitle: "Laporan dekat pintu masuk Bus loop",
    secondaryFeedCopy: "Satu laporan terstruktur terlihat sambil menunggu konfirmasi.",
    secondaryWhy: "1 laporan sejauh ini",
    secondaryLast: "6 menit lalu",
    detailCategoryLabel: "Kategori",
    detailConfidenceLabel: "Keyakinan",
    detailAgeLabel: "Waktu",
    detailExpiryLabel: "Berakhir",
    reportTimeline: "Linimasa laporan",
    reportUpdateButton: "Update laporan",
    routePlanningEyebrow: "Perencanaan rute",
    mainRoadOption: "Rute sekitar area laporan",
    mainRoadCopy: "Sekitar 7 menit. Menggunakan jalur publik yang lebih terbuka dan menjauh dari area laporan.",
    recommendedBadge: "Disarankan",
    directPath: "Jalur langsung",
    directPathCopy: "Sekitar 5 menit. Melewati area laporan saat ini lebih dekat.",
    lessContextBadge: "Konteks lebih sedikit",
    routeLimitTitle: "Batas panduan rute",
    routeLimitCopy: "Ini adalah pilihan rute di sekitar area laporan, bukan jaminan keselamatan.",
    routeTrustButton: "Cara kerja panduan rute",
    seeSafetyOptions: "Lihat opsi keselamatan",
    anonymousReportEyebrow: "Laporan terstruktur anonim",
    categoryLegend: "Kategori",
    statusLegend: "Status",
    movementLegend: "Pergerakan",
    urgencyLegend: "Urgensi",
    submitMockReport: "Kirim update",
    reportReceivedEyebrow: "Laporan diterima",
    receiptCopy: "Diterima. Terima kasih atas update Anda.",
    viewAlertsButton: "Lihat peringatan",
    anotherReportButton: "Laporan lain",
    suggestedOptionsEyebrow: "Opsi saran",
    reportedAreasAvoided: "area laporan dihindari",
    routeCardCopy: "Bandingkan rute dasar di sekitar area laporan dengan rute langsung yang lebih pendek.",
    suggestionOpenRouteTitle: "Pertimbangkan rute terbuka lain",
    suggestionOpenRouteCopy: "Jalur utama yang lebih ramai mungkin lebih mudah dinilai.",
    suggestionStaffedTitle: "Menuju tempat berstaf",
    suggestionStaffedCopy: "Stasiun, perpustakaan, meja keamanan, atau resepsionis bila membantu.",
    suggestionPauseTitle: "Berhenti sebentar bila sinyal belum jelas",
    suggestionPauseCopy: "Menunggu atau menilai ulang bisa lebih baik daripada terburu-buru.",
    noSafeRouteTitle: "Tidak menjanjikan rute aman",
    noSafeRouteCopy: "Aplikasi dapat menyorot opsi yang menghindari risiko yang dilaporkan, tetapi tidak menjamin rute mana pun aman.",
    callEmergency: "Jika ada bahaya langsung, hubungi 000",
    privacyTrustEyebrow: "Privasi dan kepercayaan",
    trustNoProfilesTitle: "Tanpa profil publik",
    trustNoProfilesCopy: "Peringatan tidak menampilkan nama pelapor, profil, foto, atau posisi laporan yang tepat.",
    trustMovementTitle: "Pergerakan Anda tetap privat",
    trustMovementCopy: "Pelapor tidak dapat melihat siapa yang dekat, siapa yang menerima peringatan, atau siapa yang mengubah rute.",
    trustTemporaryTitle: "Sementara secara default",
    trustTemporaryCopy: "Peringatan memudar otomatis kecuali update independen menunjukkan risiko masih aktif.",
    trustNoThreadsTitle: "Tanpa komentar terbuka",
    trustNoThreadsCopy: "Laporan hanya memakai kategori terstruktur, tanpa teks bebas, label identitas, atau rumor publik.",
    calmDecisionsTitle: "Dibuat untuk keputusan tenang",
    calmDecisionsCopy: "Aplikasi hanya membagikan informasi minimum untuk membantu Anda memutuskan lanjut, menunggu, atau memilih rute publik lain.",
    navHome: "Beranda",
    navReport: "Lapor",
    navTrust: "Kepercayaan",
  },
  aria: {
    appPrototype: "Prototype WalkWise",
    mobilePrototype: "Prototype aplikasi mobile",
    goBack: "Kembali",
    toggleAlerts: "Aktifkan atau nonaktifkan peringatan sekitar",
    mockMap: "Peta simulasi yang menunjukkan area peringatan perkiraan",
    yourApproxLocation: "Lokasi perkiraan Anda",
    mapZoomControls: "Kontrol zoom peta",
    zoomIn: "Perbesar peta",
    zoomOut: "Perkecil peta",
    nearbyAlertList: "Daftar peringatan sekitar",
    mockRouteMap: "Peta rute simulasi",
    closeAlertPreview: "Tutup pratinjau peringatan",
    prototypeNavigation: "Navigasi prototype",
    displayLanguage: "Bahasa tampilan",
    useLiveLocation: "Gunakan lokasi langsung",
    refreshLiveLocation: "Segarkan lokasi langsung",
    primaryMapAlert: "Tampilkan laporan Campus Walk, sekitar {distance}",
    secondaryMapAlert: "Tampilkan laporan pintu masuk Bus loop, sekitar {distance}",
  },
  safety: {
    on: "Peringatan aktif",
    off: "Peringatan mati",
    compactOn: "Aktif",
    compactOff: "Mati",
  },
  location: {
    mockPosition: "Posisi simulasi",
    simulatedDistances: "Jarak simulasi",
    liveLocation: "Lokasi langsung",
    localOnly: "Hanya lokal",
    unavailable: "Tidak tersedia",
    browserBlocked: "Diblokir browser",
    requesting: "Meminta",
    browserPrompt: "Prompt browser",
    permissionOff: "Izin mati",
    usingSimulatedDistances: "Memakai jarak simulasi",
    updatesPaused: "Update dijeda",
    locationPaused: "Lokasi dijeda",
    alertsOff: "Peringatan mati",
  },
  homeHints: {
    paused: ["Peringatan dijeda.", "Laporan sekitar disembunyikan."],
    veryClose: ["Ada laporan sangat dekat.", "Peta menunjukkan area umum."],
    nearby: ["Ada laporan di sekitar.", "Jarak bersifat perkiraan."],
    default: ["Laporan menunjukkan area umum, bukan titik tepat.", ""],
  },
  alertDetails: {
    primary: {
      pill: "Terkonfirmasi dekat",
      title: "Laporan Campus Walk",
      previewTitle: "Laporan dekat Campus Walk",
      previewCopy: "Beberapa laporan terbaru terkumpul di area umum dekat Campus Walk.",
      summary: "Beberapa laporan terbaru terkumpul di area umum dekat Campus Walk. Lokasi laporan tepat tidak ditampilkan.",
      category: "Mengikuti atau melecehkan pejalan kaki",
      confidence: "3 laporan independen",
      age: "Laporan terbaru 4 menit lalu",
      timeline: [
        ["7:24 PM", "Laporan terstruktur pertama membuat peringatan belum terverifikasi."],
        ["7:31 PM", "Konfirmasi independen meningkatkan keyakinan."],
        ["7:38 PM", "Laporan ketiga memperpanjang waktu peringatan."],
      ],
    },
    secondary: {
      pill: "Laporan belum terverifikasi",
      title: "Laporan pintu masuk Bus loop",
      previewTitle: "Laporan dekat pintu masuk Bus loop",
      previewCopy: "Satu laporan terstruktur terlihat sambil menunggu konfirmasi.",
      summary: "Satu laporan terstruktur dikirim dekat pintu masuk bus loop. Laporan tetap terpisah sampai laporan independen lain mengonfirmasi.",
      category: "Teriakan agresif",
      confidence: "1 laporan, belum terkonfirmasi",
      age: "Laporan terbaru 6 menit lalu",
      timeline: [
        ["7:36 PM", "Laporan terstruktur pertama membuat peringatan belum terverifikasi."],
        ["Sekarang", "Belum ada konfirmasi independen."],
      ],
    },
  },
  receiptLabels: {
    category: "Kategori",
    status: "Status",
    movement: "Pergerakan",
    urgency: "Urgensi",
    visibility: "Visibilitas",
    visibilityValue: "Anonim, perkiraan, berakhir otomatis",
  },
  values: {
    "Aggressive shouting": "Teriakan agresif",
    "Following or harassment": "Mengikuti atau melecehkan",
    "Blocking path": "Menghalangi jalan",
    "Fight or assault": "Perkelahian atau penyerangan",
    "Dangerous object": "Benda berbahaya",
    "Happening now": "Sekarang",
    "Happened recently": "Baru terjadi",
    "No longer visible": "Sudah tidak terlihat",
    "Fixed area": "Area tetap",
    "Moving slowly": "Bergerak pelan",
    Unknown: "Tidak tahu",
    "Concerning but not immediate danger": "Mengkhawatirkan, bukan bahaya langsung",
    "I feel unsafe nearby": "Saya merasa tidak aman di sekitar",
    "Someone may be in immediate danger": "Seseorang mungkin dalam bahaya langsung",
  },
  toasts: {
    liveLocationUsed: "Lokasi langsung dipakai secara lokal untuk prototype ini.",
    locationUnavailable: "Lokasi tidak tersedia di browser ini.",
    keepingMockLocation: "Tetap memakai mode lokasi simulasi.",
    alertsOn: "Peringatan sekitar aktif.",
    alertsPaused: "Peringatan sekitar dijeda.",
    routeSelected: "Opsi rute disimpan. Anda dapat melanjutkannya dari Beranda.",
    mockReportAdded: "Update diterima.",
  },
  expiry: (minutes) => `${minutes} menit tersisa`,
  approximate: (distance) => `Sekitar ${distance}`,
});

translations.vi = mergeTranslation({
  documentTitle: "Nguyên mẫu WalkWise",
  htmlLang: "vi",
  screenTitles: {
    home: "Xung quanh bạn",
    details: "Chi tiết báo cáo",
    route: "Lựa chọn tuyến đường",
    report: "Gửi cập nhật",
    receipt: "Đã nhận báo cáo",
    actions: "Tùy chọn",
    trust: "Quyền riêng tư và tin cậy",
  },
  screenHeadings: {
    home: "Báo cáo gần bạn",
    route: "Chọn một phương án đi bộ",
    report: "Bạn đã thấy gì?",
    receipt: "Cảm ơn. Báo cáo đã được thêm.",
    actions: "Các lựa chọn nên cân nhắc",
    trust: "Thiết kế để giảm lạm dụng",
  },
  static: {
    placeStation: "Ga",
    placeLibrary: "Thư viện",
    placeSecurity: "An ninh",
    placeBusStop: "Trạm xe buýt",
    placeUnderpass: "Lối hầm",
    placeOpenPlaza: "Quảng trường",
    legendYou: "Bạn",
    legendRepeated: "Lặp lại",
    legendUnverified: "Chưa xác minh",
    statusReports: "Báo cáo",
    statusClosest: "Gần nhất",
    statusConfirmed: "Đã xác nhận",
    statusConfirmedValue: "1 khu vực",
    nearbyReportsEyebrow: "Báo cáo gần đây",
    primaryCollapsedTitle: "Cảnh báo Campus Walk",
    primaryPill: "Đã xác nhận gần đây",
    primaryFeedTitle: "Báo cáo gần Campus Walk",
    primaryFeedCopyRest: " từ bạn. Một số báo cáo gần đây tập trung trong khu vực chung, không phải điểm chính xác.",
    whyShown: "Vì sao hiển thị",
    primaryWhy: "3 báo cáo riêng",
    lastReport: "Báo cáo mới nhất",
    primaryLast: "4 phút trước",
    routeOptionsButton: "Tùy chọn tuyến",
    detailsButton: "Chi tiết",
    hideDetail: "Ẩn chi tiết",
    secondaryCollapsedTitle: "Cảnh báo Bus loop",
    secondaryPill: "Chưa xác minh",
    secondaryFeedTitle: "Báo cáo gần lối vào Bus loop",
    secondaryFeedCopy: "Một báo cáo có cấu trúc đang hiển thị trong khi chờ xác nhận.",
    secondaryWhy: "Hiện có 1 báo cáo",
    secondaryLast: "6 phút trước",
    detailCategoryLabel: "Danh mục",
    detailConfidenceLabel: "Độ tin cậy",
    detailAgeLabel: "Thời gian",
    detailExpiryLabel: "Hết hạn",
    reportTimeline: "Dòng thời gian báo cáo",
    reportUpdateButton: "Cập nhật báo cáo",
    routePlanningEyebrow: "Lập kế hoạch tuyến",
    mainRoadOption: "Tuyến đường chính",
    mainRoadCopy: "Khoảng 7 phút. Tránh báo cáo lặp lại và đi qua khu vực có nhân sự.",
    recommendedBadge: "Gợi ý",
    directPath: "Đường trực tiếp",
    directPathCopy: "Khoảng 5 phút. Đi gần hơn khu vực báo cáo hiện tại.",
    lessContextBadge: "Ít ngữ cảnh",
    routeLimitTitle: "Giới hạn hướng dẫn tuyến",
    routeLimitCopy: "Đây là lựa chọn tuyến quanh khu vực được báo cáo, không phải bảo đảm an toàn.",
    routeTrustButton: "Cách hướng dẫn tuyến hoạt động",
    seeSafetyOptions: "Xem tùy chọn an toàn",
    anonymousReportEyebrow: "Báo cáo ẩn danh có cấu trúc",
    categoryLegend: "Danh mục",
    statusLegend: "Trạng thái",
    movementLegend: "Di chuyển",
    urgencyLegend: "Mức khẩn cấp",
    submitMockReport: "Gửi cập nhật",
    reportReceivedEyebrow: "Đã nhận báo cáo",
    receiptCopy: "Đã nhận. Cảm ơn bạn đã cập nhật.",
    viewAlertsButton: "Xem cảnh báo",
    anotherReportButton: "Báo cáo khác",
    suggestedOptionsEyebrow: "Tùy chọn gợi ý",
    reportedAreasAvoided: "khu vực báo cáo đã tránh",
    routeCardCopy: "Tránh vùng cảnh báo hiện tại và đi qua ga cùng thư viện.",
    suggestionOpenRouteTitle: "Cân nhắc tuyến mở khác",
    suggestionOpenRouteCopy: "Một tuyến đường chính đông hơn có thể dễ đánh giá hơn.",
    suggestionStaffedTitle: "Đi về nơi có nhân sự",
    suggestionStaffedCopy: "Ga, thư viện, quầy an ninh hoặc lễ tân nếu hữu ích.",
    suggestionPauseTitle: "Tạm dừng nếu tín hiệu chưa rõ",
    suggestionPauseCopy: "Chờ hoặc đánh giá lại có thể tốt hơn là đi vội.",
    noSafeRouteTitle: "Không hứa tuyến đường an toàn",
    noSafeRouteCopy: "Ứng dụng có thể nêu lựa chọn tránh rủi ro được báo cáo, nhưng không bảo đảm tuyến nào an toàn.",
    callEmergency: "Nếu có nguy hiểm ngay lập tức, gọi 000",
    privacyTrustEyebrow: "Quyền riêng tư và tin cậy",
    trustNoProfilesTitle: "Không có hồ sơ công khai",
    trustNoProfilesCopy: "Cảnh báo không hiển thị tên, hồ sơ, ảnh hoặc vị trí báo cáo chính xác.",
    trustMovementTitle: "Việc di chuyển của bạn được giữ riêng tư",
    trustMovementCopy: "Người báo cáo không thể thấy ai ở gần, ai nhận cảnh báo hoặc ai đổi tuyến.",
    trustTemporaryTitle: "Mặc định là tạm thời",
    trustTemporaryCopy: "Cảnh báo tự động mờ đi trừ khi cập nhật độc lập cho thấy rủi ro vẫn còn.",
    trustNoThreadsTitle: "Không có luồng bình luận mở",
    trustNoThreadsCopy: "Báo cáo chỉ dùng danh mục có cấu trúc, không có văn bản tự do, nhãn danh tính hoặc tin đồn công khai.",
    calmDecisionsTitle: "Hỗ trợ quyết định bình tĩnh",
    calmDecisionsCopy: "Ứng dụng chỉ chia sẻ lượng thông tin tối thiểu để giúp bạn quyết định tiếp tục, chờ hoặc chọn tuyến công cộng khác.",
    navHome: "Trang chủ",
    navReport: "Báo cáo",
    navTrust: "Tin cậy",
  },
  aria: {
    appPrototype: "Nguyên mẫu WalkWise",
    mobilePrototype: "Nguyên mẫu ứng dụng di động",
    goBack: "Quay lại",
    toggleAlerts: "Bật hoặc tắt cảnh báo gần đây",
    mockMap: "Bản đồ mô phỏng hiển thị khu vực cảnh báo ước lượng",
    yourApproxLocation: "Vị trí ước lượng của bạn",
    mapZoomControls: "Điều khiển thu phóng bản đồ",
    zoomIn: "Phóng to bản đồ",
    zoomOut: "Thu nhỏ bản đồ",
    nearbyAlertList: "Danh sách cảnh báo gần đây",
    mockRouteMap: "Bản đồ tuyến mô phỏng",
    closeAlertPreview: "Đóng xem trước cảnh báo",
    prototypeNavigation: "Điều hướng nguyên mẫu",
    displayLanguage: "Ngôn ngữ hiển thị",
    useLiveLocation: "Dùng vị trí trực tiếp",
    refreshLiveLocation: "Làm mới vị trí trực tiếp",
    primaryMapAlert: "Xem báo cáo Campus Walk, khoảng {distance}",
    secondaryMapAlert: "Xem báo cáo lối vào Bus loop, khoảng {distance}",
  },
  safety: {
    on: "Cảnh báo bật",
    off: "Cảnh báo tắt",
    compactOn: "Bật",
    compactOff: "Tắt",
  },
  location: {
    mockPosition: "Vị trí mô phỏng",
    simulatedDistances: "Khoảng cách mô phỏng",
    liveLocation: "Vị trí trực tiếp",
    localOnly: "Chỉ trên máy này",
    unavailable: "Không khả dụng",
    browserBlocked: "Trình duyệt chặn",
    requesting: "Đang yêu cầu",
    browserPrompt: "Hộp thoại trình duyệt",
    permissionOff: "Chưa cấp quyền",
    usingSimulatedDistances: "Dùng khoảng cách mô phỏng",
    updatesPaused: "Cập nhật tạm dừng",
    locationPaused: "Vị trí tạm dừng",
    alertsOff: "Cảnh báo tắt",
  },
  homeHints: {
    paused: ["Cảnh báo đã tạm dừng.", "Báo cáo gần đây đang ẩn."],
    veryClose: ["Có báo cáo rất gần.", "Bản đồ hiển thị khu vực chung."],
    nearby: ["Có báo cáo gần đây.", "Khoảng cách là ước lượng."],
    default: ["Báo cáo hiển thị khu vực chung, không phải điểm chính xác.", ""],
  },
  alertDetails: {
    primary: {
      pill: "Đã xác nhận gần đây",
      title: "Báo cáo Campus Walk",
      previewTitle: "Báo cáo gần Campus Walk",
      previewCopy: "Một số báo cáo gần đây tập trung trong khu vực chung gần Campus Walk.",
      summary: "Một số báo cáo gần đây tập trung trong khu vực chung gần Campus Walk. Vị trí báo cáo chính xác không hiển thị.",
      category: "Theo dõi hoặc quấy rối người đi bộ",
      confidence: "3 báo cáo độc lập",
      age: "Báo cáo mới nhất 4 phút trước",
      timeline: [
        ["7:24 PM", "Báo cáo có cấu trúc đầu tiên tạo cảnh báo chưa xác minh."],
        ["7:31 PM", "Xác nhận độc lập tăng độ tin cậy."],
        ["7:38 PM", "Báo cáo thứ ba kéo dài thời gian cảnh báo."],
      ],
    },
    secondary: {
      pill: "Báo cáo chưa xác minh",
      title: "Báo cáo lối vào Bus loop",
      previewTitle: "Báo cáo gần lối vào Bus loop",
      previewCopy: "Một báo cáo có cấu trúc đang hiển thị trong khi chờ xác nhận.",
      summary: "Một báo cáo có cấu trúc được gửi gần lối vào bus loop. Báo cáo được giữ riêng cho đến khi có báo cáo độc lập khác xác nhận.",
      category: "La hét gây hấn",
      confidence: "1 báo cáo, chưa xác nhận",
      age: "Báo cáo mới nhất 6 phút trước",
      timeline: [
        ["7:36 PM", "Báo cáo có cấu trúc đầu tiên tạo cảnh báo chưa xác minh."],
        ["Bây giờ", "Chưa có xác nhận độc lập."],
      ],
    },
  },
  receiptLabels: {
    category: "Danh mục",
    status: "Trạng thái",
    movement: "Di chuyển",
    urgency: "Mức khẩn cấp",
    visibility: "Hiển thị",
    visibilityValue: "Ẩn danh, ước lượng, tự động hết hạn",
  },
  values: {
    "Aggressive shouting": "La hét gây hấn",
    "Following or harassment": "Theo dõi hoặc quấy rối",
    "Blocking path": "Chặn đường",
    "Fight or assault": "Đánh nhau hoặc tấn công",
    "Dangerous object": "Vật nguy hiểm",
    "Happening now": "Đang xảy ra",
    "Happened recently": "Vừa xảy ra",
    "No longer visible": "Không còn thấy",
    "Fixed area": "Khu vực cố định",
    "Moving slowly": "Di chuyển chậm",
    Unknown: "Không rõ",
    "Concerning but not immediate danger": "Đáng lo, chưa nguy hiểm ngay",
    "I feel unsafe nearby": "Tôi thấy không an toàn gần đây",
    "Someone may be in immediate danger": "Có thể có người đang nguy hiểm",
  },
  toasts: {
    liveLocationUsed: "Vị trí trực tiếp được dùng cục bộ cho nguyên mẫu này.",
    locationUnavailable: "Trình duyệt này không có vị trí.",
    keepingMockLocation: "Tiếp tục dùng chế độ vị trí mô phỏng.",
    alertsOn: "Cảnh báo gần đây đã bật.",
    alertsPaused: "Cảnh báo gần đây đã tạm dừng.",
    routeSelected: "Đã chọn tùy chọn tuyến để xem xét.",
    mockReportAdded: "Đã nhận cập nhật.",
  },
  expiry: (minutes) => `còn ${minutes} phút`,
  approximate: (distance) => `Khoảng ${distance}`,
});

translations.es = mergeTranslation({
  documentTitle: "Prototipo WalkWise",
  htmlLang: "es",
  screenTitles: {
    home: "A tu alrededor",
    details: "Detalles del reporte",
    route: "Opciones de ruta",
    report: "Enviar actualización",
    receipt: "Reporte recibido",
    actions: "Opciones",
    trust: "Privacidad y confianza",
  },
  screenHeadings: {
    home: "Reportes cerca de ti",
    route: "Elige una opción para caminar",
    report: "¿Qué observaste?",
    receipt: "Gracias. Tu reporte fue añadido.",
    actions: "Opciones para considerar",
    trust: "Diseñado para reducir el mal uso",
  },
  static: {
    privacyTrustEyebrow: "Privacidad y confianza",
    navHome: "Inicio",
    navReport: "Reporte",
    navTrust: "Confianza",
    statusReports: "Reportes",
    statusClosest: "Más cerca",
    statusConfirmed: "Confirmado",
    nearbyReportsEyebrow: "Reportes cercanos",
    primaryCollapsedTitle: "Alerta de Campus Walk",
    primaryPill: "Confirmado cerca",
    primaryFeedTitle: "Reportes cerca de Campus Walk",
    routeOptionsButton: "Opciones de ruta",
    detailsButton: "Detalles",
    trustNoProfilesTitle: "Sin perfiles públicos",
    trustNoProfilesCopy: "Las alertas no muestran nombres, perfiles, fotos ni posiciones exactas.",
    trustMovementTitle: "Tu movimiento sigue privado",
    trustMovementCopy: "Quien reporta no puede ver quién recibió una alerta ni quién cambió de ruta.",
    trustTemporaryTitle: "Temporal por defecto",
    trustTemporaryCopy: "Las alertas desaparecen automáticamente si no llegan actualizaciones independientes.",
    trustNoThreadsTitle: "Sin comentarios abiertos",
    trustNoThreadsCopy: "Los reportes usan categorías estructuradas, sin texto libre ni rumores públicos.",
    calmDecisionsTitle: "Pensado para decisiones tranquilas",
    calmDecisionsCopy: "La app comparte solo lo mínimo para ayudarte a decidir.",
  },
  safety: {
    on: "Alertas activas",
    off: "Alertas pausadas",
    compactOn: "Activas",
    compactOff: "Pausa",
  },
  location: {
    mockPosition: "Ubicación simulada",
    simulatedDistances: "Distancias simuladas",
    liveLocation: "Ubicación en vivo",
    localOnly: "Solo local",
    locationPaused: "Ubicación pausada",
    alertsOff: "Alertas apagadas",
  },
  homeHints: {
    paused: ["Alertas pausadas.", "Los reportes cercanos están ocultos."],
    veryClose: ["Hay un reporte muy cerca.", "El mapa muestra un área general."],
    nearby: ["Hay un reporte cerca.", "Las distancias son aproximadas."],
    default: ["Los reportes muestran áreas generales, no puntos exactos.", ""],
  },
  toasts: {
    alertsOn: "Alertas cercanas activadas.",
    alertsPaused: "Alertas cercanas pausadas.",
  },
  expiry: (minutes) => `quedan ${minutes} min`,
  approximate: (distance) => `Aprox. ${distance}`,
});

translations.ja = mergeTranslation({
  documentTitle: "WalkWise プロトタイプ",
  htmlLang: "ja",
  screenTitles: {
    home: "周辺情報",
    details: "レポート詳細",
    route: "ルート候補",
    report: "更新を共有",
    receipt: "レポート受信",
    actions: "選択肢",
    trust: "プライバシーと信頼",
  },
  screenHeadings: {
    home: "近くのレポート",
    route: "歩くルートを選ぶ",
    report: "何を見ましたか？",
    receipt: "ありがとうございます。レポートを追加しました。",
    actions: "検討できる選択肢",
    trust: "悪用を減らす設計",
  },
  static: {
    privacyTrustEyebrow: "プライバシーと信頼",
    navHome: "ホーム",
    navReport: "報告",
    navTrust: "信頼",
    statusReports: "報告",
    statusClosest: "最短",
    statusConfirmed: "確認済み",
    nearbyReportsEyebrow: "近くの報告",
    primaryCollapsedTitle: "Campus Walk アラート",
    primaryPill: "近くで確認済み",
    primaryFeedTitle: "Campus Walk 付近の報告",
    routeOptionsButton: "ルート候補",
    detailsButton: "詳細",
    trustNoProfilesTitle: "公開プロフィールなし",
    trustNoProfilesCopy: "アラートには報告者名、写真、正確な位置は表示されません。",
    trustMovementTitle: "移動は非公開",
    trustMovementCopy: "報告者は誰が近くにいたか、誰が通知を受けたかを見られません。",
    trustTemporaryTitle: "初期設定は一時表示",
    trustTemporaryCopy: "独立した更新がない場合、アラートは自動的に消えます。",
    trustNoThreadsTitle: "公開コメントなし",
    trustNoThreadsCopy: "報告は構造化カテゴリのみで、自由入力や噂の投稿はありません。",
    calmDecisionsTitle: "落ち着いた判断のために",
    calmDecisionsCopy: "判断に必要な最小限の情報だけを共有します。",
  },
  safety: {
    on: "通知オン",
    off: "通知オフ",
    compactOn: "オン",
    compactOff: "オフ",
  },
  location: {
    mockPosition: "模擬位置",
    simulatedDistances: "模擬距離",
    liveLocation: "現在地",
    localOnly: "端末内のみ",
    locationPaused: "位置情報停止",
    alertsOff: "通知オフ",
  },
  homeHints: {
    paused: ["通知は停止中です。", "近くの報告は非表示です。"],
    veryClose: ["とても近い報告があります。", "地図はおおよその範囲を示します。"],
    nearby: ["近くに報告があります。", "距離は概算です。"],
    default: ["報告は正確な点ではなく、おおよその範囲で表示されます。", ""],
  },
  expiry: (minutes) => `残り${minutes}分`,
  approximate: (distance) => `約${distance}`,
});

translations.ko = mergeTranslation({
  documentTitle: "WalkWise 프로토타입",
  htmlLang: "ko",
  screenTitles: {
    home: "주변 상황",
    details: "신고 상세",
    route: "경로 선택",
    report: "업데이트 공유",
    receipt: "신고 접수됨",
    actions: "선택지",
    trust: "개인정보와 신뢰",
  },
  screenHeadings: {
    home: "주변 신고",
    route: "도보 경로 선택",
    report: "무엇을 보셨나요?",
    receipt: "감사합니다. 신고가 추가되었습니다.",
    actions: "고려할 선택지",
    trust: "오용을 줄이도록 설계",
  },
  static: {
    privacyTrustEyebrow: "개인정보와 신뢰",
    navHome: "홈",
    navReport: "신고",
    navTrust: "신뢰",
    statusReports: "신고",
    statusClosest: "가장 가까움",
    statusConfirmed: "확인됨",
    nearbyReportsEyebrow: "주변 신고",
    primaryCollapsedTitle: "Campus Walk 알림",
    primaryPill: "근처 확인됨",
    primaryFeedTitle: "Campus Walk 근처 신고",
    routeOptionsButton: "경로 선택",
    detailsButton: "상세",
    trustNoProfilesTitle: "공개 프로필 없음",
    trustNoProfilesCopy: "알림에는 신고자 이름, 사진, 정확한 위치가 표시되지 않습니다.",
    trustMovementTitle: "이동 정보는 비공개",
    trustMovementCopy: "신고자는 누가 알림을 받았는지 또는 경로를 바꿨는지 볼 수 없습니다.",
    trustTemporaryTitle: "기본은 임시 표시",
    trustTemporaryCopy: "독립 업데이트가 없으면 알림은 자동으로 사라집니다.",
    trustNoThreadsTitle: "공개 댓글 없음",
    trustNoThreadsCopy: "신고는 구조화된 카테고리만 사용하며 자유 텍스트는 없습니다.",
    calmDecisionsTitle: "차분한 판단을 위해",
    calmDecisionsCopy: "결정에 필요한 최소 정보만 공유합니다.",
  },
  safety: {
    on: "알림 켜짐",
    off: "알림 꺼짐",
    compactOn: "켜짐",
    compactOff: "꺼짐",
  },
  location: {
    mockPosition: "모의 위치",
    simulatedDistances: "모의 거리",
    liveLocation: "실시간 위치",
    localOnly: "기기 내 사용",
    locationPaused: "위치 일시정지",
    alertsOff: "알림 꺼짐",
  },
  homeHints: {
    paused: ["알림이 일시정지되었습니다.", "주변 신고가 숨겨집니다."],
    veryClose: ["매우 가까운 신고가 있습니다.", "지도는 대략적인 영역을 보여줍니다."],
    nearby: ["근처에 신고가 있습니다.", "거리는 대략적인 값입니다."],
    default: ["신고는 정확한 지점이 아닌 대략적인 영역으로 표시됩니다.", ""],
  },
  expiry: (minutes) => `${minutes}분 남음`,
  approximate: (distance) => `약 ${distance}`,
});

translations.ar = mergeTranslation({
  documentTitle: "نموذج WalkWise",
  htmlLang: "ar",
  screenTitles: {
    home: "حولك",
    details: "تفاصيل البلاغ",
    route: "خيارات الطريق",
    report: "إرسال تحديث",
    receipt: "تم استلام البلاغ",
    actions: "خيارات",
    trust: "الخصوصية والثقة",
  },
  screenHeadings: {
    home: "بلاغات قريبة منك",
    route: "اختر خيار مشي",
    report: "ماذا شاهدت؟",
    receipt: "شكرا. تمت إضافة بلاغك.",
    actions: "خيارات يمكن التفكير بها",
    trust: "مصمم لتقليل سوء الاستخدام",
  },
  static: {
    privacyTrustEyebrow: "الخصوصية والثقة",
    navHome: "الرئيسية",
    navReport: "بلاغ",
    navTrust: "الثقة",
    statusReports: "بلاغات",
    statusClosest: "الأقرب",
    statusConfirmed: "مؤكد",
    nearbyReportsEyebrow: "بلاغات قريبة",
    primaryCollapsedTitle: "تنبيه Campus Walk",
    primaryPill: "مؤكد بالقرب منك",
    primaryFeedTitle: "بلاغات قرب Campus Walk",
    routeOptionsButton: "خيارات الطريق",
    detailsButton: "تفاصيل",
    trustNoProfilesTitle: "لا ملفات عامة",
    trustNoProfilesCopy: "لا تعرض التنبيهات أسماء أو صورا أو مواقع دقيقة.",
    trustMovementTitle: "حركتك تبقى خاصة",
    trustMovementCopy: "لا يستطيع المبلغ رؤية من تلقى التنبيه أو غير الطريق.",
    trustTemporaryTitle: "مؤقت افتراضيا",
    trustTemporaryCopy: "تختفي التنبيهات تلقائيا ما لم تصل تحديثات مستقلة.",
    trustNoThreadsTitle: "لا تعليقات مفتوحة",
    trustNoThreadsCopy: "تستخدم البلاغات فئات منظمة فقط، بدون نص حر أو شائعات عامة.",
    calmDecisionsTitle: "للقرارات الهادئة",
    calmDecisionsCopy: "يشارك التطبيق الحد الأدنى من المعلومات لمساعدتك على القرار.",
  },
  safety: {
    on: "التنبيهات مفعلة",
    off: "التنبيهات متوقفة",
    compactOn: "تشغيل",
    compactOff: "إيقاف",
  },
  location: {
    mockPosition: "موقع تجريبي",
    simulatedDistances: "مسافات تجريبية",
    liveLocation: "موقع مباشر",
    localOnly: "محلي فقط",
    locationPaused: "تم إيقاف الموقع",
    alertsOff: "التنبيهات متوقفة",
  },
  homeHints: {
    paused: ["تم إيقاف التنبيهات.", "البلاغات القريبة مخفية."],
    veryClose: ["هناك بلاغ قريب جدا.", "تعرض الخريطة منطقة عامة."],
    nearby: ["هناك بلاغ قريب.", "المسافات تقريبية."],
    default: ["تعرض البلاغات مناطق عامة، لا نقاطا دقيقة.", ""],
  },
  expiry: (minutes) => `${minutes} دقيقة متبقية`,
  approximate: (distance) => `حوالي ${distance}`,
});

const screenTitle = document.querySelector("#screenTitle");
const phone = document.querySelector(".phone");
const prototypeStage = document.querySelector(".prototype-stage");
const screens = [...document.querySelectorAll("[data-screen]")];
const navButtons = [...document.querySelectorAll("[data-nav]")];
const languageButtons = [...document.querySelectorAll("[data-language]")];
const languageSelectButtons = [...document.querySelectorAll("[data-language-toggle]")];
const selectedLanguageNames = [...document.querySelectorAll("[data-selected-language-name]")];
const languageMenus = [...document.querySelectorAll("[data-language-menu]")];
const backButton = document.querySelector("#backButton");
const safetyToggle = document.querySelector("#safetyToggle");
const safetyToggleText = document.querySelector("#safetyToggleText");
const toast = document.querySelector("#toast");
const emergencyActionButton = document.querySelector("[data-emergency-action]");
const reportForm = document.querySelector("#reportForm");
const receiptDetails = document.querySelector("#receiptDetails");
const activeAlertCount = document.querySelector("#activeAlertCount");
const userReportMapPoint = document.querySelector("#userReportMapPoint");
const userReportCard = document.querySelector("#userReportCard");
const userReportTitle = document.querySelector("#userReportTitle");
const userReportCopy = document.querySelector("#userReportCopy");
const receiptCorrectionCard = document.querySelector("#receiptCorrectionCard");
const receiptCorrectionCopy = document.querySelector("#receiptCorrectionCopy");
const useLocationButton = document.querySelector("#useLocationButton");
const locationStatus = document.querySelector("#locationStatus");
const locationDetail = document.querySelector("#locationDetail");
const closestDistance = document.querySelector("#closestDistance");
const primaryMapButton = document.querySelector('[data-map-alert="primary"]');
const secondaryMapButton = document.querySelector('[data-map-alert="secondary"]');
const primaryRiskDistance = document.querySelector("#primaryRiskDistance");
const secondaryRiskDistance = document.querySelector("#secondaryRiskDistance");
const routePrimaryRiskDistance = document.querySelector("#routePrimaryRiskDistance");
const routeSecondaryRiskDistance = document.querySelector("#routeSecondaryRiskDistance");
const primaryFeedDistance = document.querySelector("#primaryFeedDistance");
const primaryFeedCopyRest = document.querySelector("#primaryFeedCopyRest");
const primaryCollapsedDistance = document.querySelector("#primaryCollapsedDistance");
const secondaryFeedDistance = document.querySelector("#secondaryFeedDistance");
const primaryExpiry = document.querySelector("#primaryExpiry");
const primaryCollapsedExpiry = document.querySelector("#primaryCollapsedExpiry");
const secondaryExpiry = document.querySelector("#secondaryExpiry");
const secondaryExpandedExpiry = document.querySelector("#secondaryExpandedExpiry");
const activeRouteCard = document.querySelector("#activeRouteCard");
const activeRouteName = document.querySelector("#activeRouteName");
const activeRouteCopy = document.querySelector("#activeRouteCopy");
const detailConfidencePill = document.querySelector("#detailConfidencePill");
const detailSummary = document.querySelector("#detailSummary");
const detailCategory = document.querySelector("#detailCategory");
const detailConfidence = document.querySelector("#detailConfidence");
const detailAge = document.querySelector("#detailAge");
const detailExpiry = document.querySelector("#detailCountdown");
const detailTimeline = document.querySelector("#detailTimeline");
const alertSheetScrim = document.querySelector("#alertSheetScrim");
const alertSheet = document.querySelector("#alertSheet");
const alertSheetClose = document.querySelector("#alertSheetClose");
const sheetPill = document.querySelector("#sheetPill");
const sheetExpiry = document.querySelector("#sheetExpiry");
const sheetTitle = document.querySelector("#sheetTitle");
const sheetCopy = document.querySelector("#sheetCopy");
const sheetRouteButton = document.querySelector("#sheetRouteButton");
const sheetDetailsButton = document.querySelector("#sheetDetailsButton");
const homeHint = document.querySelector("#homeHint");
const mapLayer = document.querySelector("#mapLayer");
const routeMapCard = document.querySelector(".route-map-card");
const routeMapLayer = document.querySelector("#routeMapLayer");
const routeOptimizationNote = document.querySelector("#routeOptimizationNote");
const routePreferenceButtons = [...document.querySelectorAll("[data-route-preference]")];
const routeDestinationButtons = [...document.querySelectorAll("[data-route-destination]")];
const destinationInput = document.querySelector("#destinationInput");
const setDestinationButton = document.querySelector("#setDestinationButton");
const routeEndLabel = document.querySelector("#routeEndLabel");
const activeRouteLabel = document.querySelector("#activeRouteLabel");
const routeSummaryTitle = document.querySelector("#routeSummaryTitle");
const routeReasonList = document.querySelector("#routeReasonList");
const mainRouteLine = document.querySelector("#mainRouteLine");
const directRouteLine = document.querySelector("#directRouteLine");
const staffedRouteLine = document.querySelector("#staffedRouteLine");
const mainFocusRouteLine = document.querySelector("#mainFocusRouteLine");
const transitRouteLine = document.querySelector("#transitRouteLine");
const zoomInButton = document.querySelector("#zoomInButton");
const zoomOutButton = document.querySelector("#zoomOutButton");
const zoomLevel = document.querySelector("#zoomLevel");
const routeZoomInButton = document.querySelector("#routeZoomInButton");
const routeZoomOutButton = document.querySelector("#routeZoomOutButton");
const routeZoomLevel = document.querySelector("#routeZoomLevel");
const sideEyebrow = document.querySelector("#sideEyebrow");
const sideTitle = document.querySelector("#sideTitle");
const sideCopy = document.querySelector("#sideCopy");
const sideList = document.querySelector("#sideList");
const sideMetric = document.querySelector("#sideMetric");

const bodyHeadings = {
  home: document.querySelector("#homeHeading"),
  route: document.querySelector("#routeHeading"),
  report: document.querySelector("#reportHeading"),
  receipt: document.querySelector("#receiptHeading"),
  actions: document.querySelector("#actionsHeading"),
  trust: document.querySelector("#trustHeading"),
};

const demoReportOffsets = {
  primary: { meters: 250, bearing: 38 },
  secondary: { meters: 180, bearing: 282 },
};

const rootScreens = new Set(["home", "report", "trust"]);
const routeDestinations = {
  library: {
    labelKey: "destinationLibrary",
    main: "174,252 174,286 304,286 304,104 321,104",
    direct: "174,252 200,139 321,104",
    staffed: "174,252 174,286 304,286 304,104 321,104",
    mainFocus: "174,252 174,286 304,286 304,104 321,104",
    transit: "174,252 174,286 304,286 304,104 321,104",
    combined: "174,252 174,286 304,286 304,104 321,104",
  },
  station: {
    labelKey: "destinationStation",
    main: "174,252 174,286 90,286 90,85 60,85 60,62",
    direct: "174,252 140,230 60,62",
    staffed: "174,252 174,286 90,286 90,85 60,85 60,62",
    mainFocus: "174,252 174,286 90,286 90,85 60,85 60,62",
    transit: "174,252 174,286 90,286 90,85 60,85 60,62",
    combined: "174,252 174,286 90,286 90,85 60,85 60,62",
  },
  busStop: {
    labelKey: "destinationBusStop",
    main: "174,252 174,286 72,286 72,296",
    direct: "174,252 140,230 72,296",
    staffed: "174,252 174,286 72,286 72,296",
    mainFocus: "174,252 174,286 72,286 72,296",
    transit: "174,252 174,286 72,286 72,296",
    combined: "174,252 174,286 72,286 72,296",
  },
  security: {
    labelKey: "destinationSecurity",
    main: "174,252 174,286 304,286 304,64 254,64",
    direct: "174,252 200,139 254,64",
    staffed: "174,252 174,286 304,286 304,64 254,64",
    mainFocus: "174,252 174,286 304,286 304,64 254,64",
    transit: "174,252 174,286 304,286 304,64 254,64",
    combined: "174,252 174,286 304,286 304,64 254,64",
  },
  custom: {
    labelKey: "destinationCustom",
    main: "174,252 174,286 276,286 276,309",
    direct: "174,252 200,139 276,304",
    staffed: "174,252 174,286 276,286 276,309",
    mainFocus: "174,252 174,286 276,286 276,309",
    transit: "174,252 174,286 276,286 276,309",
    combined: "174,252 174,286 276,286 276,309",
  },
};
const languageNames = {
  en: "English",
  zh: "中文",
  id: "Bahasa",
  vi: "Tiếng Việt",
  ja: "日本語",
  ko: "한국어",
  es: "Español",
  ar: "العربية",
};

const languageShortNames = {
  en: "EN",
  zh: "ZH",
  id: "ID",
  vi: "VI",
  ja: "JA",
  ko: "KO",
  es: "ES",
  ar: "AR",
};

function t() {
  return translations[state.language];
}

function staticCopy(key) {
  return t().static[key] || translations.en.static[key] || key;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function translateValue(value) {
  return t().values[value] || value;
}

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
}

function applyStaticText() {
  const copy = t();
  document.title = copy.documentTitle;
  document.documentElement.lang = copy.htmlLang;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = copy.static[node.dataset.i18n];
    if (value !== undefined) node.textContent = value;
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
    const value = copy.aria[node.dataset.i18nAriaLabel];
    if (value !== undefined) node.setAttribute("aria-label", value);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const value = copy.static[node.dataset.i18nPlaceholder];
    if (value !== undefined) node.setAttribute("placeholder", value);
  });

  Object.entries(bodyHeadings).forEach(([screen, node]) => {
    if (node && copy.screenHeadings[screen]) node.textContent = copy.screenHeadings[screen];
  });

  if (primaryFeedCopyRest) primaryFeedCopyRest.textContent = copy.static.primaryFeedCopyRest;

  document.querySelectorAll("[data-field] button[data-value]").forEach((button) => {
    button.textContent = translateValue(button.dataset.value);
  });
}

function updateLanguageButtons() {
  languageButtons.forEach((button) => {
    const language = button.dataset.language;
    const name = languageNames[language] || language;
    const shortName = languageShortNames[language] || language.toUpperCase();
    const strong = button.querySelector("strong");
    const small = button.querySelector("small");
    const htmlLang = translations[language]?.htmlLang || language;
    if (strong) strong.textContent = name;
    if (small) small.textContent = shortName;
    button.lang = htmlLang;
    button.dir = language === "ar" ? "rtl" : "ltr";
  });

  selectedLanguageNames.forEach((label) => {
    const style = label.dataset.selectedLanguageName;
    label.textContent =
      style === "short"
        ? languageShortNames[state.language] || languageShortNames.en
        : languageNames[state.language] || languageNames.en;
  });

  languageButtons.forEach((button) => {
    const active = button.dataset.language === state.language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
    button.setAttribute("aria-selected", String(active));
  });
}

function setLanguageMenuOpen(open, menuId = null) {
  languageMenus.forEach((menu) => {
    const shouldOpen = open && (!menuId || menu.id === menuId);
    menu.hidden = !shouldOpen;
    if (shouldOpen) {
      window.requestAnimationFrame(() => {
        menu.querySelector(".active")?.scrollIntoView({ block: "nearest" });
      });
    }
  });

  languageSelectButtons.forEach((button) => {
    const controls = button.getAttribute("aria-controls");
    button.setAttribute("aria-expanded", String(open && (!menuId || controls === menuId)));
  });
}

function applyLanguage() {
  applyStaticText();
  updateLanguageButtons();
  updateSafetyToggleText();
  renderLocationText();
  updateDistanceLabels(state.distances.primary, state.distances.secondary);
  updateCountdown();
  updateReportCount();
  renderAlertDetails();
  updateRoutePlan();
  updateRoutePreferences();
  renderActiveRouteCard();
  renderUserReportCard();
  if (receiptDetails && receiptDetails.children.length > 0) renderReceipt();
  if (alertSheet && !alertSheet.hidden) renderAlertSheet(alertSheet.dataset.alertKey || state.selectedAlert);
  screenTitle.textContent = t().screenTitles[state.screen];
  updateSidePanel(state.screen);
}

function setLanguage(language) {
  if (!translations[language]) return;
  if (state.language === language) {
    setLanguageMenuOpen(false);
    return;
  }
  state.language = language;
  applyLanguage();
  setLanguageMenuOpen(false);
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function showToastKey(key) {
  showToast(t().toasts[key]);
}

function getAlertMinutes(key) {
  return key === "secondary" ? state.secondaryMinutesLeft : state.minutesLeft;
}

function getExpiryLabel(key) {
  return t().expiry(getAlertMinutes(key));
}

function updateCountdown() {
  if (primaryExpiry) primaryExpiry.textContent = getExpiryLabel("primary");
  if (primaryCollapsedExpiry) primaryCollapsedExpiry.textContent = getExpiryLabel("primary");
  if (secondaryExpiry) secondaryExpiry.textContent = getExpiryLabel("secondary");
  if (secondaryExpandedExpiry) secondaryExpandedExpiry.textContent = getExpiryLabel("secondary");
  if (detailExpiry) detailExpiry.textContent = getExpiryLabel(state.selectedAlert);
  if (sheetExpiry && alertSheet && !alertSheet.hidden) {
    sheetExpiry.textContent = getExpiryLabel(alertSheet.dataset.alertKey || "primary");
  }
}

function fitPhoneToViewport() {
  if (!phone || !prototypeStage || window.innerWidth <= 840) {
    if (phone) phone.style.transform = "";
    if (prototypeStage) prototypeStage.style.setProperty("--phone-scale", "1");
    return;
  }

  const availableHeight = window.innerHeight - 40;
  const scale = Math.min(1, Math.max(0.72, availableHeight / 852));
  phone.style.transform = `scale(${scale})`;
  prototypeStage.style.setProperty("--phone-scale", String(scale));
}

function updateMapZoom() {
  if (!mapLayer || !zoomLevel) return;
  mapLayer.style.setProperty("--map-scale", String(state.mapZoom));
  zoomLevel.textContent = `${Math.round(state.mapZoom * 100)}%`;
}

function setMapZoom(nextZoom) {
  state.mapZoom = Math.min(2.2, Math.max(0.6, Number(nextZoom.toFixed(2))));
  updateMapZoom();
}

function updateRouteMapZoom() {
  if (!routeMapLayer || !routeZoomLevel) return;
  routeMapLayer.style.setProperty("--route-map-scale", String(state.routeMapZoom));
  routeZoomLevel.textContent = `${Math.round(state.routeMapZoom * 100)}%`;
}

function setRouteMapZoom(nextZoom) {
  state.routeMapZoom = Math.min(2.2, Math.max(0.6, Number(nextZoom.toFixed(2))));
  updateRouteMapZoom();
}

function showRouteLabelsTemporarily(duration = 2200) {
  if (!routeMapCard) return;
  routeMapCard.classList.add("route-labels-visible");
  window.clearTimeout(state.routeLabelTimer);
  state.routeLabelTimer = window.setTimeout(() => {
    routeMapCard.classList.remove("route-labels-visible");
  }, duration);
}

function getRouteDestination() {
  return routeDestinations[state.routeDestination] || routeDestinations.library;
}

function getDestinationLabel() {
  return state.routeDestinationLabel || t().static[getRouteDestination().labelKey] || t().static.destinationCustom;
}

function resolveDestinationKey(value) {
  const normalised = value.trim().toLowerCase();
  if (normalised.includes("station") || normalised.includes("车站")) return "station";
  if (normalised.includes("bus") || normalised.includes("公交")) return "busStop";
  if (normalised.includes("security") || normalised.includes("安保")) return "security";
  if (normalised.includes("library") || normalised.includes("图书馆")) return "library";
  return "custom";
}

function getSelectedRoutePreferences() {
  return Array.isArray(state.routePreferences)
    ? state.routePreferences.filter((key) => ["staffed", "main", "transit"].includes(key))
    : [];
}

function getPlannedRoutePoints(destination) {
  const selected = getSelectedRoutePreferences();
  if (selected.length > 1 && destination.combined) return destination.combined;
  if (selected.includes("staffed")) return destination.staffed;
  if (selected.includes("transit")) return destination.transit;
  if (selected.includes("main")) return destination.mainFocus;
  return destination.main;
}

function getPreferenceSummaryLabel() {
  const selected = getSelectedRoutePreferences();
  if (selected.length === 0) return staticCopy("suggestedRouteLabel");
  if (selected.length > 1) return staticCopy("combinedRouteLabel");
  return getRoutePreferenceLabel(selected[0]);
}

function updateRouteChoices() {
  document.querySelectorAll("[data-route-choice]").forEach((choice) => {
    choice.classList.toggle("selected", choice.dataset.routeChoice === state.routeChoice);
  });
}

function updateRouteMapView() {
  if (!routeMapCard) return;
  routeMapCard.dataset.routeView = state.routeChoice === "direct" ? "direct" : "planned";
  if (activeRouteLabel) {
    activeRouteLabel.textContent =
      state.routeChoice === "direct" ? staticCopy("directPath") : getPreferenceSummaryLabel();
  }
  updateRouteHighlights();
  updateRouteExplanation();
}

function updateRouteHighlights() {
  if (!routeMapCard) return;
  const selected = state.routeChoice === "direct" ? [] : getSelectedRoutePreferences();
  ["staffed", "main", "transit"].forEach((key) => {
    routeMapCard.classList.toggle(`focus-${key}`, selected.includes(key));
  });
}

function getRouteReasonItems() {
  if (state.routeChoice === "direct") {
    return [staticCopy("routeReasonDirect"), staticCopy("routeReasonDestination").replace("{destination}", getDestinationLabel())];
  }

  const selected = getSelectedRoutePreferences();
  const reasonKeys = {
    staffed: "routeReasonStaffed",
    main: "routeReasonMain",
    transit: "routeReasonTransit",
  };
  return [
    ...(selected.length === 0
      ? [staticCopy("routeReasonDefault")]
      : selected.map((key) => staticCopy(reasonKeys[key]))),
    staticCopy("routeReasonDestination").replace("{destination}", getDestinationLabel()),
  ];
}

function updateRouteExplanation() {
  if (!routeSummaryTitle || !routeReasonList) return;

  const selected = getSelectedRoutePreferences();
  if (state.routeChoice === "direct") {
    routeSummaryTitle.textContent = staticCopy("routeSummaryDirect");
  } else if (selected.length === 0) {
    routeSummaryTitle.textContent = staticCopy("routeSummaryDefault");
  } else if (selected.length > 1) {
    routeSummaryTitle.textContent = staticCopy("routeSummaryCombined");
  } else {
    routeSummaryTitle.textContent = getRoutePreferenceLabel(selected[0]);
  }

  routeReasonList.innerHTML = getRouteReasonItems()
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
}

function updateRoutePlan() {
  const destination = getRouteDestination();
  if (routeMapCard) {
    routeMapCard.dataset.destination = state.routeDestination;
  }
  if (mainRouteLine) mainRouteLine.setAttribute("points", getPlannedRoutePoints(destination));
  if (directRouteLine) directRouteLine.setAttribute("points", destination.direct);
  if (staffedRouteLine) staffedRouteLine.setAttribute("points", destination.staffed);
  if (mainFocusRouteLine) mainFocusRouteLine.setAttribute("points", destination.mainFocus);
  if (transitRouteLine) transitRouteLine.setAttribute("points", destination.transit);

  const label = getDestinationLabel();
  if (destinationInput && document.activeElement !== destinationInput) destinationInput.value = label;
  if (routeEndLabel) routeEndLabel.textContent = label;

  routeDestinationButtons.forEach((button) => {
    const pressed = !state.routeDestinationLabel && button.dataset.routeDestination === state.routeDestination;
    button.setAttribute("aria-pressed", String(pressed));
  });

  updateRouteMapView();
}

function setRouteDestination(destinationKey, label = null) {
  if (!routeDestinations[destinationKey]) return;
  if (state.routeDestination === destinationKey && state.routeDestinationLabel === label) return;
  state.routeDestination = destinationKey;
  state.routeDestinationLabel = label;
  updateRoutePlan();
  renderActiveRouteCard();
  flashRouteMapChange();
  showRouteLabelsTemporarily();
}

function setTypedDestination() {
  const value = destinationInput?.value.trim();
  if (!value) return;
  setRouteDestination(resolveDestinationKey(value), value);
}

function getRouteChoiceLabel() {
  return state.routeChoice === "direct" ? t().static.directPath : getPreferenceSummaryLabel();
}

function renderActiveRouteCard() {
  if (!activeRouteCard || !activeRouteName || !activeRouteCopy) return;
  activeRouteCard.hidden = !state.routeActive;
  if (!state.routeActive) return;

  activeRouteName.textContent = `${t().static.tripFromValue} -> ${getDestinationLabel()}`;
  activeRouteCopy.textContent = t().static.activeRouteCopy;
}

function saveCurrentRouteForHome() {
  state.routeActive = true;
  renderActiveRouteCard();
}

function getRoutePreferenceLabel(key) {
  if (key === "staffed") return staticCopy("prefStaffed");
  if (key === "main") return staticCopy("prefMainRoads");
  return staticCopy("prefTransit");
}

function updateRoutePreferences() {
  const selected = getSelectedRoutePreferences();
  routePreferenceButtons.forEach((button) => {
    const active = selected.includes(button.dataset.routePreference);
    button.setAttribute("aria-pressed", String(active));
  });

  if (!routeOptimizationNote) return;
  if (selected.length === 0) {
    routeOptimizationNote.textContent = staticCopy("routeDefaultCopy");
    return;
  }

  routeOptimizationNote.textContent = `${staticCopy("routeOptimisingPrefix")} ${selected
    .map(getRoutePreferenceLabel)
    .join(" + ")}`;
}

function setRoutePreference(key) {
  if (!["staffed", "main", "transit"].includes(key)) return;
  const selected = getSelectedRoutePreferences();
  const isActive = selected.includes(key);
  state.routePreferences = isActive ? selected.filter((item) => item !== key) : [...selected, key];
  state.routeChoice = "main";
  state.routeActive = true;
  updateRouteChoices();
  updateRoutePlan();
  updateRoutePreferences();
  renderActiveRouteCard();
  flashRouteMapChange();
  showRouteLabelsTemporarily();
}

function flashRouteMapChange() {
  if (!routeMapCard) return;
  routeMapCard.classList.add("route-recalculated");
  window.clearTimeout(state.routeUpdateTimer);
  state.routeUpdateTimer = window.setTimeout(() => {
    routeMapCard.classList.remove("route-recalculated");
  }, 850);
}

function setRouteChoice(choiceKey, showFeedback = false) {
  state.routeChoice = choiceKey;
  updateRouteChoices();
  updateRouteMapView();
  if (showFeedback) {
    state.routeActive = true;
    renderActiveRouteCard();
    showRouteLabelsTemporarily();
    showToastKey("routeSelected");
  }
}

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function toDegrees(value) {
  return (value * 180) / Math.PI;
}

function destinationPoint(origin, distanceMeters, bearingDegrees) {
  const earthRadius = 6371000;
  const angularDistance = distanceMeters / earthRadius;
  const bearing = toRadians(bearingDegrees);
  const lat1 = toRadians(origin.latitude);
  const lon1 = toRadians(origin.longitude);

  const lat2 = Math.asin(
    Math.sin(lat1) * Math.cos(angularDistance) +
      Math.cos(lat1) * Math.sin(angularDistance) * Math.cos(bearing)
  );
  const lon2 =
    lon1 +
    Math.atan2(
      Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(lat1),
      Math.cos(angularDistance) - Math.sin(lat1) * Math.sin(lat2)
    );

  return {
    latitude: toDegrees(lat2),
    longitude: ((toDegrees(lon2) + 540) % 360) - 180,
  };
}

function distanceBetween(start, end) {
  const earthRadius = 6371000;
  const lat1 = toRadians(start.latitude);
  const lat2 = toRadians(end.latitude);
  const deltaLat = toRadians(end.latitude - start.latitude);
  const deltaLon = toRadians(end.longitude - start.longitude);
  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
  return 2 * earthRadius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistance(meters) {
  if (state.language === "zh") {
    if (meters >= 1000) return `${(meters / 1000).toFixed(1)}公里`;
    return `${Math.round(meters)}米`;
  }
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)}km`;
  return `${Math.round(meters)}m`;
}

function formatApproxDistance(meters) {
  return t().approximate(formatDistance(meters));
}

function updateMapButtonLabels(primaryLabel, secondaryLabel) {
  if (primaryMapButton) {
    primaryMapButton.setAttribute(
      "aria-label",
      t().aria.primaryMapAlert.replace("{distance}", primaryLabel)
    );
  }
  if (secondaryMapButton) {
    secondaryMapButton.setAttribute(
      "aria-label",
      t().aria.secondaryMapAlert.replace("{distance}", secondaryLabel)
    );
  }
}

function updateDistanceLabels(primaryMeters, secondaryMeters) {
  state.distances.primary = primaryMeters;
  state.distances.secondary = secondaryMeters;
  const primaryLabel = formatDistance(primaryMeters);
  const secondaryLabel = formatDistance(secondaryMeters);
  const closestLabel = formatDistance(Math.min(primaryMeters, secondaryMeters));
  primaryRiskDistance.textContent = primaryLabel;
  if (routePrimaryRiskDistance) routePrimaryRiskDistance.textContent = primaryLabel;
  primaryFeedDistance.textContent = formatApproxDistance(primaryMeters);
  if (primaryCollapsedDistance) primaryCollapsedDistance.textContent = formatApproxDistance(primaryMeters);
  secondaryRiskDistance.textContent = secondaryLabel;
  if (routeSecondaryRiskDistance) routeSecondaryRiskDistance.textContent = secondaryLabel;
  secondaryFeedDistance.textContent = formatApproxDistance(secondaryMeters);
  closestDistance.textContent = closestLabel;
  updateMapButtonLabels(primaryLabel, secondaryLabel);
  updateHomeHint();
}

function updateHomeHint() {
  if (!homeHint) return;
  let hintKey = "default";
  if (!state.safetyMode) {
    hintKey = "paused";
  } else {
    const closest = Math.min(state.distances.primary, state.distances.secondary);
    if (closest <= 80) {
      hintKey = "veryClose";
    } else if (closest <= 200) {
      hintKey = "nearby";
    }
  }

  const [strong, rest] = t().homeHints[hintKey];
  homeHint.innerHTML = `<strong>${escapeHtml(strong)}</strong>${rest ? ` ${escapeHtml(rest)}` : ""}`;
}

function setLocationText(statusKey, detailKey) {
  state.locationStatusKey = statusKey;
  state.locationDetailKey = detailKey;
  renderLocationText();
}

function updateLocationButtonLabel() {
  if (!useLocationButton) return;
  const labelKey = state.locationStatusKey === "liveLocation" ? "refreshLiveLocation" : "useLiveLocation";
  useLocationButton.setAttribute("aria-label", t().aria[labelKey]);
}

function renderLocationText() {
  if (locationStatus) locationStatus.textContent = t().location[state.locationStatusKey];
  if (locationDetail) locationDetail.textContent = t().location[state.locationDetailKey];
  updateLocationButtonLabel();
}

function useLivePosition(position) {
  const coords = {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  };
  state.livePosition = coords;
  if (!state.reportPoints) {
    state.reportPoints = {
      primary: destinationPoint(coords, demoReportOffsets.primary.meters, demoReportOffsets.primary.bearing),
      secondary: destinationPoint(coords, demoReportOffsets.secondary.meters, demoReportOffsets.secondary.bearing),
    };
  }
  const primaryMeters = distanceBetween(coords, state.reportPoints.primary);
  const secondaryMeters = distanceBetween(coords, state.reportPoints.secondary);
  updateDistanceLabels(primaryMeters, secondaryMeters);
  setLocationText("liveLocation", "localOnly");
  useLocationButton.classList.add("active");
  showToastKey("liveLocationUsed");
}

function stopLiveLocationWatch() {
  if (state.locationWatchId !== null && navigator.geolocation) {
    navigator.geolocation.clearWatch(state.locationWatchId);
    state.locationWatchId = null;
  }
}

function requestLiveLocation() {
  if (!navigator.geolocation) {
    setLocationText("unavailable", "browserBlocked");
    showToastKey("locationUnavailable");
    return;
  }

  setLocationText("requesting", "browserPrompt");
  navigator.geolocation.getCurrentPosition(
    useLivePosition,
    (error) => {
      setLocationText(
        "mockPosition",
        error.code === error.PERMISSION_DENIED ? "permissionOff" : "usingSimulatedDistances"
      );
      showToastKey("keepingMockLocation");
    },
    {
      enableHighAccuracy: false,
      maximumAge: 60000,
      timeout: 10000,
    }
  );

  if (state.locationWatchId === null) {
    state.locationWatchId = navigator.geolocation.watchPosition(
      useLivePosition,
      () => {
        setLocationText(state.locationStatusKey, "updatesPaused");
      },
      {
        enableHighAccuracy: false,
        maximumAge: 30000,
        timeout: 15000,
      }
    );
  }
}

function updateBackButton() {
  if (!backButton) return;
  const canGoBack = state.history.length > 0 && !rootScreens.has(state.screen);
  backButton.hidden = !canGoBack;
  phone.classList.toggle("has-back", canGoBack);
  phone.classList.toggle("is-home", state.screen === "home");
  updateSafetyToggleText();
}

function updateSafetyToggleText() {
  if (!safetyToggleText) return;
  const compact = phone.classList.contains("has-back") || phone.classList.contains("is-home");
  const labels = t().safety;
  if (state.safetyMode) {
    safetyToggleText.textContent = compact ? labels.compactOn : labels.on;
  } else {
    safetyToggleText.textContent = compact ? labels.compactOff : labels.off;
  }
}

function selectAlert(key) {
  if (t().alertDetails[key]) {
    state.selectedAlert = key;
  }
}

function renderAlertDetails() {
  const detail = t().alertDetails[state.selectedAlert] || t().alertDetails.primary;
  if (!detailConfidencePill || !detailSummary || !detailCategory || !detailConfidence || !detailAge || !detailExpiry || !detailTimeline) {
    return;
  }

  detailConfidencePill.textContent = detail.pill;
  document.querySelector("#detailsHeading").textContent = detail.title;
  detailSummary.textContent = detail.summary;
  detailCategory.textContent = detail.category;
  detailConfidence.textContent = detail.confidence;
  detailAge.textContent = detail.age;
  detailExpiry.textContent = getExpiryLabel(state.selectedAlert);
  detailTimeline.innerHTML = detail.timeline
    .map(([time, text]) => `<li><span>${escapeHtml(time)}</span> ${escapeHtml(text)}</li>`)
    .join("");
}

function rememberScrollPosition(screenName = state.screen) {
  const activeScreen = screens.find((screen) => screen.dataset.screen === screenName);
  if (!activeScreen) return;
  state.scrollPositions[screenName] = activeScreen.scrollTop;
}

function navigate(screenName, options = {}) {
  if (!t().screenTitles[screenName]) return;
  const { addHistory = true, resetHistory = false, restoreScroll = false } = options;
  const previousScreen = state.screen;
  rememberScrollPosition();
  hideAlertSheet();
  setLanguageMenuOpen(false);
  if (resetHistory) {
    state.history = [];
  } else if (addHistory && screenName !== state.screen) {
    state.history.push(state.screen);
  }
  state.screen = screenName;
  if (screenName === "details") {
    renderAlertDetails();
  }
  if (screenName === "route") {
    saveCurrentRouteForHome();
    if (previousScreen !== "route") {
      state.routeMapZoom = state.mapZoom;
      updateRouteMapZoom();
    }
    showRouteLabelsTemporarily();
  }
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === screenName);
    if (screen.dataset.screen === screenName) {
      screen.scrollTop = restoreScroll ? state.scrollPositions[screenName] || 0 : 0;
    }
  });
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.nav === screenName);
  });
  screenTitle.textContent = t().screenTitles[screenName];
  updateSidePanel(screenName);
  updateBackButton();
}

function goBack() {
  const previous = state.history.pop() || "home";
  navigate(previous, { addHistory: false, restoreScroll: true });
}

function updateSidePanel(screenName) {
  const content = translations.en.sidePanel[screenName];
  if (!content || !sideEyebrow || !sideTitle || !sideCopy || !sideList || !sideMetric) return;
  sideEyebrow.textContent = content.eyebrow;
  sideTitle.textContent = content.title;
  sideCopy.textContent = content.copy;
  sideList.innerHTML = content.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  sideMetric.innerHTML = `<span>${escapeHtml(content.metricLabel)}</span><strong>${escapeHtml(content.metric)}</strong>`;
}

function setSafetyMode(enabled) {
  state.safetyMode = enabled;
  safetyToggle.setAttribute("aria-pressed", String(enabled));
  updateSafetyToggleText();
  phone.classList.toggle("alerts-paused", !enabled);
  if (!enabled) {
    stopLiveLocationWatch();
    if (state.locationStatusKey === "liveLocation") {
      setLocationText("locationPaused", "alertsOff");
      useLocationButton.classList.remove("active");
    }
  }
  updateHomeHint();
  showToastKey(enabled ? "alertsOn" : "alertsPaused");
}

function setFeedItemExpanded(button, expanded) {
  const card = button.closest(".feed-card");
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  if (!card || !panel) return;

  const controlId = button.getAttribute("aria-controls");
  document.querySelectorAll(`[data-feed-toggle][aria-controls="${controlId}"]`).forEach((toggle) => {
    toggle.setAttribute("aria-expanded", String(expanded));
  });
  card.classList.toggle("expanded", expanded);
  panel.hidden = !expanded;
}

function toggleFeedItem(button) {
  setFeedItemExpanded(button, button.getAttribute("aria-expanded") !== "true");
}

function renderAlertSheet(key) {
  const detail = t().alertDetails[key] || t().alertDetails.primary;
  sheetPill.className = key === "secondary" ? "confidence-pill amber-pill" : "confidence-pill";
  sheetPill.textContent = detail.pill;
  sheetExpiry.textContent = getExpiryLabel(key);
  sheetTitle.textContent = detail.previewTitle;
  sheetCopy.textContent = detail.previewCopy;
}

function openAlertSheet(key) {
  selectAlert(key);
  if (!alertSheet || !alertSheetScrim || !sheetPill || !sheetExpiry || !sheetTitle || !sheetCopy) return;

  alertSheet.dataset.alertKey = state.selectedAlert;
  alertSheet.classList.toggle("unverified", state.selectedAlert === "secondary");
  renderAlertSheet(state.selectedAlert);
  alertSheetScrim.hidden = false;
  alertSheet.hidden = false;
}

function hideAlertSheet() {
  if (alertSheetScrim) alertSheetScrim.hidden = true;
  if (alertSheet) alertSheet.hidden = true;
}

function selectOption(button) {
  const group = button.closest("[data-field]");
  if (!group) return;
  const field = group.dataset.field;
  state.draft[field] = button.dataset.value;
  group.querySelectorAll("button").forEach((candidate) => {
    candidate.classList.toggle("selected", candidate === button);
  });
}

function renderReceipt() {
  const labels = t().receiptLabels;
  const rows = [
    [labels.category, translateValue(state.draft.category)],
    [labels.status, translateValue(state.draft.status)],
    [labels.movement, translateValue(state.draft.movement)],
    [labels.urgency, translateValue(state.draft.urgency)],
    [labels.visibility, labels.visibilityValue],
  ];
  receiptDetails.innerHTML = rows
    .map(
      ([label, value]) => `
        <div>
          <dt>${escapeHtml(label)}</dt>
          <dd>${escapeHtml(value)}</dd>
        </div>
      `
    )
    .join("");
}

function updateReportCount() {
  if (activeAlertCount) activeAlertCount.textContent = String(state.reportCount);
}

function renderUserReportCard() {
  const report = state.userReport;
  if (userReportCard) userReportCard.hidden = !report;
  if (userReportMapPoint) userReportMapPoint.hidden = !report || report.state !== "active";
  if (receiptCorrectionCard) receiptCorrectionCard.hidden = !report;
  if (!report || !userReportTitle || !userReportCopy) return;

  const correctionLocked = report.correctionLocked || report.state !== "active";
  userReportCard?.classList.toggle("cleared", report.state === "cleared");
  userReportCard?.classList.toggle("withdrawn", report.state === "withdrawn");
  userReportCard?.classList.toggle("locked", correctionLocked);
  receiptCorrectionCard?.classList.toggle("locked", correctionLocked);

  if (report.state === "withdrawn") {
    userReportTitle.textContent = staticCopy("userReportWithdrawnTitle");
    userReportCopy.textContent = staticCopy("userReportWithdrawnCopy");
  } else if (report.state === "cleared") {
    userReportTitle.textContent = staticCopy("userReportClearedTitle");
    userReportCopy.textContent = staticCopy("userReportClearedCopy");
  } else {
    userReportTitle.textContent = staticCopy("userReportActiveTitle");
    userReportCopy.textContent = staticCopy("userReportActiveCopy").replace("{category}", translateValue(report.category));
  }

  if (receiptCorrectionCopy) receiptCorrectionCopy.textContent = correctionLocked ? staticCopy("correctionLockedCopy") : staticCopy("correctionCopy");

  document.querySelectorAll('[data-report-action="gone"]').forEach((button) => {
    button.hidden = correctionLocked;
  });
  document.querySelectorAll('[data-report-action="withdraw"]').forEach((button) => {
    button.hidden = correctionLocked;
  });
}

function submitDraftReport() {
  const isVisible = state.draft.status !== "No longer visible";
  state.userReport = {
    category: state.draft.category,
    status: state.draft.status,
    movement: state.draft.movement,
    urgency: state.draft.urgency,
    state: isVisible ? "active" : "cleared",
    correctionLocked: !isVisible,
  };
  updateReportCount();
  renderUserReportCard();
  return true;
}

function handleReportAction(action) {
  if (!state.userReport || state.userReport.correctionLocked) return;
  if (action === "gone") {
    state.userReport.state = "cleared";
    state.userReport.status = "No longer visible";
  } else if (action === "withdraw") {
    state.userReport.state = "withdrawn";
  }
  state.userReport.correctionLocked = true;
  renderUserReportCard();
  if (receiptDetails && receiptDetails.children.length > 0) renderReceipt();
}

function bindEvents() {
  languageSelectButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const menuId = button.getAttribute("aria-controls");
      const menu = menuId ? document.getElementById(menuId) : null;
      setLanguageMenuOpen(menu?.hidden ?? true, menuId);
    });
  });

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });

  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectAlert(button.dataset.alertKey);
      const isRootNav = button.classList.contains("nav-item");
      const scrollTargetId = button.dataset.scrollTarget;
      navigate(button.dataset.nav, {
        resetHistory: isRootNav,
        restoreScroll: button.dataset.nav === "home" && !scrollTargetId,
      });
      if (scrollTargetId) {
        window.requestAnimationFrame(() => {
          const target = document.getElementById(scrollTargetId);
          const screen = target?.closest(".screen");
          if (target && screen && !target.hidden) {
            screen.scrollTo({ top: Math.max(0, target.offsetTop - 12), behavior: "smooth" });
          }
        });
      }
    });
  });

  backButton.addEventListener("click", goBack);

  safetyToggle.addEventListener("click", () => {
    setSafetyMode(!state.safetyMode);
  });

  emergencyActionButton?.addEventListener("click", () => {
    showToastKey("emergencyDemo");
  });

  useLocationButton.addEventListener("click", requestLiveLocation);

  zoomInButton.addEventListener("click", () => setMapZoom(state.mapZoom + 0.2));
  zoomOutButton.addEventListener("click", () => setMapZoom(state.mapZoom - 0.2));
  routeZoomInButton?.addEventListener("click", () => setRouteMapZoom(state.routeMapZoom + 0.2));
  routeZoomOutButton?.addEventListener("click", () => setRouteMapZoom(state.routeMapZoom - 0.2));
  routeMapCard?.addEventListener("click", () => showRouteLabelsTemporarily());
  userReportMapPoint?.addEventListener("click", () => {
    const screen = userReportCard?.closest(".screen");
    if (screen && userReportCard && !userReportCard.hidden) {
      screen.scrollTo({ top: Math.max(0, userReportCard.offsetTop - 12), behavior: "smooth" });
    }
  });

  document.querySelectorAll("[data-feed-toggle]").forEach((button) => {
    button.addEventListener("click", () => toggleFeedItem(button));
  });

  document.querySelectorAll("[data-map-alert]").forEach((button) => {
    button.addEventListener("click", () => openAlertSheet(button.dataset.mapAlert));
  });

  alertSheetClose.addEventListener("click", hideAlertSheet);
  alertSheetScrim.addEventListener("click", hideAlertSheet);
  sheetRouteButton.addEventListener("click", () => {
    selectAlert(alertSheet.dataset.alertKey);
    navigate("actions");
  });
  sheetDetailsButton.addEventListener("click", () => {
    selectAlert(alertSheet.dataset.alertKey);
    navigate("details");
  });

  document.querySelectorAll("[data-route-choice]").forEach((choice) => {
    choice.addEventListener("click", () => {
      setRouteChoice(choice.dataset.routeChoice, true);
    });
  });

  routePreferenceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setRoutePreference(button.dataset.routePreference);
    });
  });

  routeDestinationButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setRouteDestination(button.dataset.routeDestination);
    });
  });

  setDestinationButton?.addEventListener("click", setTypedDestination);
  destinationInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      setTypedDestination();
    }
  });

  document.querySelectorAll("[data-field] button").forEach((button) => {
    button.addEventListener("click", () => selectOption(button));
  });

  document.querySelectorAll(".suggestion").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".suggestion").forEach((item) => {
        item.classList.toggle("selected", item === button);
      });
      document.querySelectorAll(".suggestion-card").forEach((card) => {
        card.classList.toggle("selected", card.contains(button));
      });
    });
  });

  document.querySelectorAll("[data-report-action]").forEach((button) => {
    button.addEventListener("click", () => handleReportAction(button.dataset.reportAction));
  });

  reportForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!submitDraftReport()) return;
    updateCountdown();
    renderReceipt();
    navigate("receipt");
    showToastKey("mockReportAdded");
  });
}

bindEvents();
applyLanguage();
updateMapZoom();
updateRouteMapZoom();
setRouteChoice(state.routeChoice);
updateRoutePreferences();
renderActiveRouteCard();
renderUserReportCard();
updateBackButton();
fitPhoneToViewport();
window.addEventListener("resize", fitPhoneToViewport);

window.setInterval(() => {
  if (state.minutesLeft > 1) state.minutesLeft -= 1;
  if (state.secondaryMinutesLeft > 1) state.secondaryMinutesLeft -= 1;
  updateCountdown();
}, 60000);
