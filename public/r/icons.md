# Icons (`icons`)

> Every befui icon as a React component, drawn on one grid. They follow the text colour and size, and can redraw on hover.

Group: Display. See it work: https://befui.vercel.app/#/icons

## Add it

```bash
npx github:RandomKid24/befui add icons
```

```tsx
import { SearchIcon } from '@/components/ui/icons';
```

The file lands in `src/components/ui/icons.tsx`.

## Example

```tsx
import { SearchIcon, ArrowRightIcon } from '@/components/ui/icons';

<SearchIcon />                 // 16px, follows text color, static
<SearchIcon className="size-6" />
<ArrowRightIcon draw />        // opt-in: redraws on hover
<SearchIcon weight={2.5} />     // heavier stroke

// All 390 icons: BefMark, SearchIcon, CopyIcon, CheckIcon, XIcon, PlusIcon, MenuIcon, ArrowRightIcon, ChevronRightIcon, SunIcon, MoonIcon, SparkleIcon, ZapIcon, ComponentsIcon, BlocksIcon, LayersIcon, PackageIcon, PaletteIcon, BookIcon, CommandKeyIcon, MonitorIcon, TabletIcon, PhoneIcon, UploadIcon, ChevronLeftIcon, ChevronDownIcon, ChevronUpIcon, ArrowLeftIcon, ArrowUpIcon, ArrowDownIcon, SortIcon, MinusIcon, MoreIcon, RefreshIcon, InfoIcon, AlertIcon, AlertCircleIcon, CheckCircleIcon, XCircleIcon, LoaderIcon, ShieldIcon, UserIcon, UsersIcon, MailIcon, BellIcon, CalendarIcon, ClockIcon, HomeIcon, SettingsIcon, LockIcon, GlobeIcon, StarIcon, HeartIcon, BookmarkIcon, EditIcon, TrashIcon, DownloadIcon, FilterIcon, EyeIcon, EyeOffIcon, LinkIcon, ExternalLinkIcon, LogOutIcon, ListIcon, FileIcon, FolderIcon, ImageIcon, PlayIcon, PauseIcon, BarChartIcon, TrendingIcon, CodeIcon, TerminalIcon, ArchiveIcon, CakeIcon, CreditCardIcon, FolderInputIcon, GitMergeIcon, InboxIcon, IndianRupeeIcon, LayoutDashboardIcon, LayoutGridIcon, MegaphoneIcon, MessageSquareIcon, MousePointerClickIcon, PanelLeftIcon, SaveIcon, Share2Icon, TargetIcon, UserCircleIcon, UserMinusIcon, UserPlusIcon, WalletIcon, ArrowUpRightIcon, ArrowDownRightIcon, PrinterIcon, CallIcon, MapPinIcon, CameraIcon, MicIcon, VideoIcon, WifiIcon, BatteryIcon, BluetoothIcon, ShareIcon, SendIcon, PaperclipIcon, TagIcon, FlagIcon, PinIcon, ThumbsUpIcon, SmileIcon, KeyIcon, UnlockIcon, TableIcon, DatabaseIcon, ServerIcon, CloudIcon, CloudUploadIcon, PieChartIcon, LineChartIcon, ActivityIcon, PercentIcon, CalculatorIcon, ReceiptIcon, TruckIcon, ShoppingCartIcon, ShoppingBagIcon, GiftIcon, BriefcaseIcon, BuildingIcon, GraduationCapIcon, AwardIcon, TrophyIcon, RocketIcon, LightbulbIcon, FlameIcon, DropletIcon, LeafIcon, MoreVerticalIcon, GripIcon, MaximizeIcon, MinimizeIcon, ZoomInIcon, ZoomOutIcon, UndoIcon, RedoIcon, BoldIcon, ItalicIcon, UnderlineIcon, AlignLeftIcon, AlignCenterIcon, QuoteIcon, HashIcon, AtSignIcon, GitBranchIcon, HelpCircleIcon, ShieldCheckIcon, BanIcon, LifeBuoyIcon, PowerIcon, TimerIcon, HourglassIcon, CompassIcon, MapIcon, NavigationIcon, BoxIcon, CornerDownRightIcon, ChevronsLeftIcon, ChevronsRightIcon, PlusCircleIcon, MinusCircleIcon, UserCheckIcon, FileTextIcon, FileSpreadsheetIcon, FolderPlusIcon, FolderOpenIcon, KanbanIcon, PanelRightIcon, ColumnsIcon, TextIcon, ClipboardIcon, ClipboardCheckIcon, CheckSquareIcon, SquareIcon, CircleIcon, VolumeIcon, VolumeOffIcon, SkipForwardIcon, SkipBackIcon, ChevronsUpDownIcon, ArrowUpLeftIcon, ArrowDownLeftIcon, ReplyIcon, ForwardIcon, RepeatIcon, ShuffleIcon, MoveIcon, RotateCwIcon, RotateCcwIcon, HistoryIcon, LogInIcon, SlidersIcon, ToggleIcon, GaugeIcon, ChartAreaIcon, BarChartHorizontalIcon, TrendingDownIcon, ListChecksIcon, LayoutListIcon, PanelTopIcon, PanelBottomIcon, RowsIcon, GridIcon, SidebarLeftIcon, WorkflowIcon, NetworkIcon, DiamondIcon, TriangleIcon, HexagonIcon, CircleDotIcon, AsteriskIcon, BellOffIcon, BellRingIcon, MailOpenIcon, MessageCircleIcon, IdCardIcon, UserXIcon, BadgeCheckIcon, CrownIcon, GemIcon, MedalIcon, WandIcon, BotIcon, MehIcon, FrownIcon, BanknoteIcon, CoinsIcon, DollarSignIcon, LandmarkIcon, StoreIcon, TicketIcon, WarehouseIcon, Building2Icon, ScaleIcon, FileCodeIcon, FilePlusIcon, FileCheckIcon, ClipboardListIcon, StickyNoteIcon, NewspaperIcon, RssIcon, FilmIcon, MusicIcon, HeadphonesIcon, CpuIcon, HardDriveIcon, LaptopIcon, PlugIcon, CloudDownloadIcon, WifiOffIcon, ScanIcon, QrCodeIcon, BugIcon, FlaskIcon, ShieldAlertIcon, OctagonAlertIcon, TriangleAlertIcon, CalendarCheckIcon, AlarmClockIcon, ThermometerIcon, CoffeeIcon, CarIcon, PillIcon, TypeIcon, StrikethroughIcon, AlignRightIcon, TranslateIcon, ContrastIcon, ScissorsIcon, CropIcon, RulerIcon, StethoscopeIcon, SyringeIcon, HeartPulseIcon, BrainIcon, BandageIcon, DnaIcon, MicroscopeIcon, AmbulanceIcon, HospitalIcon, ToothIcon, MedicalCrossIcon, BedIcon, EuroIcon, PoundIcon, YenIcon, BitcoinIcon, PiggyBankIcon, SafeIcon, HandshakeIcon, InvoiceIcon, ScatterChartIcon, FunnelIcon, SigmaIcon, RadarChartIcon, CandlestickChartIcon, DonutChartIcon, StackedBarIcon, HistogramIcon, CloudRainIcon, CloudSnowIcon, CloudLightningIcon, CloudSunIcon, CloudFogIcon, WindIcon, SunriseIcon, SunsetIcon, UmbrellaIcon, SnowflakeIcon, BusIcon, TrainIcon, BikeIcon, ShipIcon, PlaneIcon, FuelIcon, ParkingIcon, AnchorIcon, ScooterIcon, RoadIcon, KeyboardIcon, SignalBarsIcon, BatteryChargingIcon, CastIcon, FingerprintIcon, ArrowLeftRightIcon, ArrowUpDownIcon, ChevronsUpIcon, ChevronsDownIcon, CornerUpLeftIcon, CornerUpRightIcon, CornerDownLeftIcon, ArrowDownToLineIcon, ArrowUpFromLineIcon, PanelLeftCloseIcon, PanelLeftOpenIcon, ExpandIcon, ShrinkIcon, FullscreenIcon, SidebarRightIcon, LayoutTemplateIcon, AlignJustifyIcon, ListOrderedIcon, Heading1Icon, Heading2Icon, Heading3Icon, IndentIcon, OutdentIcon, HighlighterIcon, PilcrowIcon, FileImageIcon, FileVideoIcon, FileAudioIcon, FileXIcon, FileDownIcon, FileUpIcon, FileArchiveIcon, FileJsonIcon, BracesIcon, BracketsIcon, WebhookIcon, PuzzleIcon, GitCommitIcon, GitPullRequestIcon, GitForkIcon, BinaryIcon, UnlinkIcon, PinOffIcon, ThumbsDownIcon, GripVerticalIcon, GripHorizontalIcon, ToggleRightIcon, CrosshairIcon, DotIcon, EqualIcon, UserCogIcon, CalendarPlusIcon, CalendarDaysIcon, CalendarXIcon, ReplyAllIcon
```

Source: https://befui.vercel.app/r/icons.json (`files[0].content`).
