// Type definitions for Minecraft Bedrock Edition Script APIs
// Project: https://github.com/xKingDark/bedrock-metadata
// Definitions by: xKingDark <https://github.com/xKingDark>
/**
 * @internal
 * @packageDocumentation
 * Manifest Details
 * ```json
 * { "module_name": "@minecraft/server-editor-private-bindings", "version": "0.1.0-internal" }
 * ```
 */
import * as minecraftcommon from "@minecraft/common";
import * as minecraftserver from "@minecraft/server";
export enum AnnotationAnchorOrientation {
    TopLeft      = 0,
    TopCenter    = 1,
    TopRight     = 2,
    CenterLeft   = 3,
    Center       = 4,
    CenterRight  = 5,
    BottomLeft   = 6,
    BottomCenter = 7,
    BottomRight  = 8,
}

export enum AnnotationFacing {
    Camera = 0,
    Manual = 1,
}

export enum AnnotationInteractionMode {
    None    = 0,
    Drawing = 1,
    Erasing = 2,
}

export enum AnnotationNoteType {
    Csv  = "Csv",
    Text = "Text",
}

export enum AnnotationTransactionPayloadType {
    Everything = 0,
    Location   = 1,
    Visibility = 2,
    Tags       = 3,
}

export enum AnnotationType {
    Invalid       = 0,
    Drawing       = 1,
    Text          = 3,
    CommentEntity = 4,
}

export enum AudioSettingsProperty {
    AreSoundsMuted = "AreSoundsMuted",
    IsMusicMuted   = "IsMusicMuted",
}

export enum Axis {
    None = 0,
    X    = 1,
    Y    = 2,
    Z    = 4,
}

export enum BlockMaskListType {
    Disabled = "Disabled",
    Mask     = "Mask",
    Replace  = "Replace",
}

export enum BlockPaletteItemType {
    Simple      = 0,
    Probability = 1,
}

export enum BlockUtilityExtrudeDirection {
    Down  = 0,
    Up    = 1,
    North = 2,
    South = 3,
    West  = 4,
    East  = 5,
}

export enum BlockUtilityFloodMatchCriteria {
    NonAir                 = 0,
    SameBlockType          = 1,
    Solid                  = 2,
    Custom                 = 3,
    SameBlockTypeAndStates = 4,
}

export enum BrushDirectionalPlacementMode {
    IgnoreCamera    = 0,
    NormalCamera    = 1,
    OppositeCamera  = 2,
    CameraLeft      = 3,
    CameraRight     = 4,
    CameraFromAbove = 5,
    CameraFromBelow = 6,
    FrontFacePosX   = 7,
    FrontFaceNegX   = 8,
    FrontFacePosZ   = 9,
    FrontFaceNegZ   = 10,
    FrontFacePosY   = 11,
    FrontFaceNegY   = 12,
    Random2Axes     = 13,
    Random3Axes     = 14,
}

export enum BrushElevationMode {
    Raise = 0,
    Lower = 1,
}

export enum ContiguousSelectionType {
    SameBlock          = 0,
    SameBlockAndStates = 1,
    SolidBlocks        = 2,
    AllBlocks          = 3,
    Custom             = 4,
}

export enum CursorControlMode {
    Keyboard         = 0,
    Mouse            = 1,
    KeyboardAndMouse = 2,
    Fixed            = 3,
}

export enum CursorPrecisionMode {
    Block = 0,
    Point = 1,
}

export enum CursorTargetMode {
    Block = 0,
    Face  = 1,
}

export enum DaylightCycle {
    Normal    = 0,
    AlwaysDay = 1,
    LockTime  = 2,
}

export enum DirectionAxisLock {
    None = 0,
    X    = 1,
    Y    = 2,
    XY   = 3,
    Z    = 4,
    XZ   = 5,
    YZ   = 6,
    XYZ  = 7,
}

export enum EditorMode {
    Crosshair = "Crosshair",
    Tool      = "Tool",
}

export enum EditorRealmsServiceAvailability {
    NotLoggedIn          = 0,
    NoRealmsSubscription = 1,
    DedicatedServer      = 2,
    NotServerHost        = 3,
    Success              = 4,
    Unknown              = 5,
}

export enum EntityOperationType {
    Create = 0,
    Delete = 1,
}

export enum ExportProgressStep {
    Starting                = 0,
    RemovingLeftoverLayouts = 1,
    BakingLayouts           = 2,
    ExportingWorld          = 3,
    RemovingBakedLayouts    = 4,
    Finishing               = 5,
}

export enum ExportResult {
    ValidWorldExport            = 0,
    LevelFetchFailed            = 1,
    FileArchiverFetchFailed     = 2,
    ProjectConverterFetchFailed = 3,
    PlayerNotFound              = 4,
    WorldExportFailed           = 5,
    WorldExportBusy             = 6,
    EditorSystemFailure         = 7,
    ExportCancelled             = 8,
}

export enum FeatureFlagCategory {
    Server = 0,
    Client = 1,
}

export enum FilePickerError {
    AccessDenied = "access-denied",
    Busy         = "file-selector-busy",
    Cancelled    = "cancelled",
    FileTooLarge = "file-too-large",
}

export enum FlattenMode {
    Both = 0,
    Down = 1,
    Up   = 2,
}

export enum FloodOperation {
    None  = 0,
    Raise = 1,
    Lower = 2,
}

export enum GamePublishSetting {
    NoMultiPlay      = 0,
    InviteOnly       = 1,
    FriendsOnly      = 2,
    FriendsOfFriends = 3,
    Public           = 4,
}

export enum GeneralInputBindingPriority {
    Undo           = 0,
    Redo           = 1,
    Cut            = 2,
    Copy           = 3,
    Paste          = 4,
    Delete         = 5,
    Clear          = 6,
    Fill           = 7,
    ApplyFlood     = 8,
    OpenChatWindow = 9,
    Reload         = 10,
    ShowGameMenu   = 11,
    ToggleMode     = 12,
    ShowLogPanel   = 13,
}

export enum GraphicsSettingsProperty {
    DisableBlockEntityRendering = "DisableBlockEntityRendering",
    DisableCloudRendering       = "DisableCloudRendering",
    DisableEntityRendering      = "DisableEntityRendering",
    DisableParticleRendering    = "DisableParticleRendering",
    DisableTerrainRendering     = "DisableTerrainRendering",
    DisableWeatherRendering     = "DisableWeatherRendering",
    GraphicsMode                = "GraphicsMode",
    NightVision                 = "NightVision",
    ShowChat                    = "ShowChat",
    ShowChunkBoundaries         = "ShowChunkBoundaries",
    ShowCompass                 = "ShowCompass",
    ShowInvisibleBlocks         = "ShowInvisibleBlocks",
    ShowToastNotifications      = "ShowToastNotifications",
}

export enum InputModifier {
    Unused  = 0,
    None    = 1,
    Alt     = 2,
    Control = 4,
    Shift   = 8,
    Any     = 15,
}

export enum JigsawJointType {
    Rollable = 0,
    Aligned  = 1,
}

export enum JigsawJsonType {
    Processor    = 0,
    Structure    = 1,
    StructureSet = 2,
    TemplatePool = 3,
}

export enum LogChannel {
    Message = 1,
    Toast   = 2,
    All     = 3,
}

export enum MeshColorSourceKind {
    MaterialBaseColor = "material-base-color",
    VertexColor       = "vertex-color",
}

export enum MeshLoadError {
    AccessDenied     = "access-denied",
    EmptyFile        = "empty-file",
    FileTooLarge     = "file-too-large",
    InternalError    = "internal-error",
    MeshNotFound     = "mesh-not-found",
    MissingMaterials = "missing-materials",
    TooManyTriangles = "too-many-triangles",
    UnknownFormat    = "unknown-format",
}

export enum MeshPlacementError {
    BatchedPlacementFailure = "batched-placement-failure",
    Cancelled               = "cancelled",
    CommitInProgress        = "commit-in-progress",
    GridAxisExceeded        = "grid-axis-exceeded",
    GridVolumeExceeded      = "grid-volume-exceeded",
    InvalidBlockType        = "invalid-block-type",
    InvalidParameters       = "invalid-parameters",
    NoBlocks                = "no-blocks",
    NoTransaction           = "no-transaction",
    PlayerUnavailable       = "player-unavailable",
    VoxelizationTimeout     = "voxelization-timeout",
}

export enum MinimapMarkerType {
    Multiplayer = 0,
    Location    = 1,
    Custom      = 2,
}

export enum MinimapTrackingMode {
    FollowPlayer = 0,
    FreeCenter   = 1,
}

export enum MinimapViewType {
    BlockView       = 0,
    CustomBiomeView = 1,
}

export enum MouseActionCategory {
    Button = 1,
    Wheel  = 2,
    Drag   = 3,
}

export enum MouseCursorIconType {
    Crosshair  = "Crosshair",
    Default    = "Default",
    Move       = "Move",
    NotAllowed = "NotAllowed",
    Wait       = "Wait",
}

export enum PaintCompletionState {
    Success  = 0,
    Canceled = 1,
    Failed   = 2,
}

export enum PaintMode {
    BlockPaint     = 0,
    FreehandSelect = 1,
    Smooth         = 2,
    Roughen        = 3,
    Flatten        = 4,
    Elevation      = 5,
}

export enum PersistenceGroupType {
    Local       = 0,
    Replication = 1,
    Shared      = 2,
}

export enum PersistenceScope {
    ClientProject = 0,
    ClientGlobal  = 1,
    ServerProject = 2,
    ServerGlobal  = 3,
}

export enum Plane {
    None = 0,
    XY   = 1,
    XZ   = 2,
    YZ   = 4,
}

export enum PlaytestSessionResult {
    OK                   = 0,
    InvalidSessionHandle = 1,
    SessionInfoNotFound  = 2,
    TooManyPlayers       = 3,
    WorldExportFailed    = 4,
    WorldExportBusy      = 5,
    UnsupportedScenario  = 6,
    EditorSystemFailure  = 7,
    InvalidLevelId       = 8,
    PlayerNotFound       = 9,
    ResponseTimeout      = 10,
    UnspecifiedError     = 11,
    Cancelled            = 12,
}

export enum PrefabBakeActivity {
    Baking    = 0,
    Restoring = 1,
}

export enum PrefabInstanceInteractionEventType {
    Clicked      = "Clicked",
    Moved        = "Moved",
    MoveRejected = "MoveRejected",
}

export enum PrefabSource {
    Global  = "Global",
    Project = "Project",
    Unknown = "Unknown",
}

export enum PrimitiveType {
    Text          = 0,
    Box           = 1,
    Line          = 2,
    Disc          = 4,
    AxialSphere   = 5,
    Cylinder      = 7,
    Pyramid       = 8,
    Ellipsoid     = 9,
    Cuboid        = 10,
    Cone          = 11,
    WireframeMesh = 12,
}

export enum ProjectExportType {
    PlayableWorld  = 0,
    ProjectBackup  = 1,
    WorldTemplate  = 2,
    ShareableWorld = 3,
}

export enum ProjectRegionAvailabilityMode {
    Loaded  = 0,
    Ticking = 1,
}

export enum RealmsServiceStatus {
    Fetching  = 0,
    Idle      = 1,
    Exporting = 2,
    Uploading = 3,
}

export enum RealmsWorldUploadResult {
    Unknown               = 0,
    Success               = 1,
    ExportWorldFailure    = 2,
    UploadWorldFailure    = 3,
    EditorSystemFailure   = 4,
    WorldUploadBusy       = 5,
    WorldNameNonCompliant = 6,
    Cancelled             = 7,
}

export enum RenderPlaneGridResolution {
    EightBlocks   = "EightBlocks",
    FourBlocks    = "FourBlocks",
    None          = "None",
    OneBlock      = "OneBlock",
    SixteenBlocks = "SixteenBlocks",
}

export enum SelectionVolumeEventType {
    Set       = 1,
    Add       = 2,
    Remove    = 3,
    Translate = 4,
    Move      = 5,
    Clear     = 6,
}

export enum SpeedSettingsProperty {
    FlySpeedMultiplier = "FlySpeedMultiplier",
}

export enum SplineType {
    Line    = 0,
    Hermite = 1,
}

export enum StructureSource {
    BehaviorPack  = 0,
    EditorProject = 1,
    File          = 2,
    Level         = 3,
}

export enum ThemeSettingsColorKey {
    Caret                        = "Caret",
    Confirm1                     = "Confirm1",
    Confirm2                     = "Confirm2",
    Confirm3                     = "Confirm3",
    ConfirmFill                  = "ConfirmFill",
    ControlsGeneralFill          = "ControlsGeneralFill",
    ControlsGeneralHighlight     = "ControlsGeneralHighlight",
    Coordinate1                  = "Coordinate1",
    Coordinate2                  = "Coordinate2",
    Coordinate3                  = "Coordinate3",
    CoordinateControlX           = "CoordinateControlX",
    CoordinateControlY           = "CoordinateControlY",
    CoordinateControlZ           = "CoordinateControlZ",
    CursorVolumeBorder           = "CursorVolumeBorder",
    CursorVolumeFill             = "CursorVolumeFill",
    Destroy1                     = "Destroy1",
    Destroy2                     = "Destroy2",
    Destroy3                     = "Destroy3",
    DestroyFill                  = "DestroyFill",
    DisableBackground            = "DisableBackground",
    DisableFill                  = "DisableFill",
    DisableOutline               = "DisableOutline",
    DisableText                  = "DisableText",
    DropDown1                    = "DropDown1",
    DropDown2                    = "DropDown2",
    DropDown3                    = "DropDown3",
    ElementBorder                = "ElementBorder",
    Error                        = "Error",
    FocusErrorOutline            = "FocusErrorOutline",
    FocusOutline                 = "FocusOutline",
    HeaderBackground             = "HeaderBackground",
    HotbarOutline                = "HotbarOutline",
    Info1                        = "Info1",
    Info2                        = "Info2",
    Info3                        = "Info3",
    InfoFill                     = "InfoFill",
    PanelBackground              = "PanelBackground",
    PanelBorder                  = "PanelBorder",
    PlacementVolumeBorder        = "PlacementVolumeBorder",
    PlacementVolumeFill          = "PlacementVolumeFill",
    PrefillVolumeBorder          = "PrefillVolumeBorder",
    PrefillVolumeFill            = "PrefillVolumeFill",
    PrimaryActive                = "PrimaryActive",
    PrimaryAttention             = "PrimaryAttention",
    PrimaryBackground1           = "PrimaryBackground1",
    PrimaryBackground2           = "PrimaryBackground2",
    PrimaryBackground3           = "PrimaryBackground3",
    PrimaryBackground4           = "PrimaryBackground4",
    PrimaryDefault               = "PrimaryDefault",
    PrimaryDisable               = "PrimaryDisable",
    PrimaryMute                  = "PrimaryMute",
    ScrollBar                    = "ScrollBar",
    SecondaryActive              = "SecondaryActive",
    SecondaryAttention           = "SecondaryAttention",
    SecondaryBackground1         = "SecondaryBackground1",
    SecondaryBackground2         = "SecondaryBackground2",
    SecondaryBackground3         = "SecondaryBackground3",
    SecondaryDefault             = "SecondaryDefault",
    SecondaryDisable             = "SecondaryDisable",
    SecondaryMute                = "SecondaryMute",
    SelectionVolumeBorder        = "SelectionVolumeBorder",
    SelectionVolumeFill          = "SelectionVolumeFill",
    SelectionVolumeOutlineBorder = "SelectionVolumeOutlineBorder",
    SelectionVolumeOutlineFill   = "SelectionVolumeOutlineFill",
    TitleBarBackground           = "TitleBarBackground",
    ViewportOutline              = "ViewportOutline",
    Warning                      = "Warning",
}

export enum TransactionProcessState {
    Ended   = "Ended",
    Started = "Started",
}

export enum WidgetCollisionType {
    None   = 0,
    Radius = 1,
    Bounds = 2,
}

export enum WidgetComponentType {
    BoundingBox   = "BoundingBox",
    Clipboard     = "Clipboard",
    Entity        = "Entity",
    Gizmo         = "Gizmo",
    Grid          = "Grid",
    Guide         = "Guide",
    RenderPlane   = "RenderPlane",
    RenderPrim    = "RenderPrim",
    Spline        = "Spline",
    Text          = "Text",
    VolumeOutline = "VolumeOutline",
}

export enum WidgetGizmoEventType {
    CornerGrabbed     = "CornerGrabbed",
    CornerMoved       = "CornerMoved",
    CornerReleased    = "CornerReleased",
    OriginActivated   = "OriginActivated",
    OriginDeactivated = "OriginDeactivated",
    OriginGrabbed     = "OriginGrabbed",
    OriginMoved       = "OriginMoved",
    OriginReleased    = "OriginReleased",
}

export enum WidgetGizmoRotationEventType {
    Cancelled = "Cancelled",
    Grabbed   = "Grabbed",
    Moved     = "Moved",
    Released  = "Released",
}

export enum WidgetGizmoScaleMode {
    World  = 0,
    Screen = 1,
}

export enum WidgetGroupSelectionMode {
    Multiple = "Multiple",
    None     = "None",
    Single   = "Single",
}

export enum WidgetGuideSensorBlockFilter {
    Any        = 0,
    Collidable = 1,
    FullBlocks = 2,
}

export enum WidgetGuideSensorDirection {
    None      = 0,
    PositiveY = 1,
    NegativeY = 2,
    PositiveZ = 4,
    NegativeZ = 8,
    PositiveX = 16,
    NegativeX = 32,
    All       = 63,
}

export enum WidgetMouseButtonActionType {
    Pressed  = 0,
    Released = 1,
    Drag     = 2,
}

export enum WorldGeneratorType {
    Flat      = "Flat",
    Nether    = "Nether",
    Overworld = "Overworld",
    TheEnd    = "TheEnd",
    Void      = "Void",
}

export class AnnotationDrawingInteractionSettings {
    readonly mode: AnnotationInteractionMode;
    readonly target?: string;
    constructor(target?: string);
}

export class AnnotationDrawInteractionResult {
    private constructor();
    readonly annotationId: string;
    readonly isCreation: boolean;
    readonly isSuccess: boolean;
}

export class AnnotationErasingInteractionSettings {
    readonly mode: AnnotationInteractionMode;
    readonly target?: string;
    constructor(target?: string);
}

export class AnnotationInstance {
    private constructor();
    readonly isLocked: boolean;
    readonly isValid: boolean;
    readonly metadata: AnnotationMetadata;
}

export class AnnotationManager {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    acquireAnnotationLock(id: string, lockId?: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    beginDrawingInteraction(
        targetOrCreateSettings: DrawingAnnotationCreateSettings | string,
        startPosition: minecraftserver.Vector3,
        callback: (arg0: AnnotationDrawInteractionResult) => void,
        segmentSettings: DrawingAnnotationSegmentSettings,
    ): number;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    cancelDrawingStroke(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    createCommentEntityAnnotation(
        dimension: minecraftserver.Dimension,
        location: minecraftserver.Vector3,
        settings?: CommentEntityAnnotationSettings,
    ): AnnotationMetadata | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    createTextAnnotation(
        dimension: minecraftserver.Dimension,
        location: minecraftserver.Vector3,
        settings?: TextAnnotationSettings,
    ): AnnotationMetadata | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    deleteAnnotation(id: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    deleteAnnotations(ids: string[]): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    endDrawingInteraction(requestId: number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    exportAnnotationNotes(ids: string[], file: SaveFileHandle, format: AnnotationNoteType): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getAllMetadata(): AnnotationMetadata[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getInstance(id: string): AnnotationInstance | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getInteractionMode(): AnnotationInteractionMode;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getMetadata(id: string): AnnotationMetadata | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getPlayerVisibleAnnotations(): string[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    hasInstance(id: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    isAnnotationLocked(id: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    isAnnotationLockedByMe(id: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    isAnnotationVisible(id: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    leaseInstance(id: string): Promise<LeasedAnnotationInstance>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    releaseAnnotationLock(id: string, lockId?: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setDrawingDistanceScalingEnabled(enabled: boolean): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setInteractionSettings(
        settings?: AnnotationDrawingInteractionSettings | AnnotationErasingInteractionSettings,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setShowAnnotations(showAnnotations: boolean): void;
}

export class AnnotationMetadata {
    private constructor();
    readonly creationDate: number;
    readonly dimension: string;
    readonly id: string;
    readonly isLocked: boolean;
    readonly isValid: boolean;
    readonly location: minecraftserver.Vector3;
    readonly name: string;
    readonly tags: string[];
    readonly "type": AnnotationType;
    readonly visible: boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setLocation(location: minecraftserver.Vector3): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setName(name: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setTags(tags: string[]): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setVisible(visible: boolean): void;
}

export class AnnotationTransactionOperation {
    constructor(annotationManager: AnnotationManager, pendingTransaction: PendingTransaction);
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    trackAnnotationChange(payload: AnnotationTransactionPayloadType, annotationIds?: string[]): boolean;
}

export class AudioSettings {
    private constructor();
    get(property: AudioSettingsProperty): boolean | number | undefined;
    getAll(): Record<string, boolean | number>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    set(property: AudioSettingsProperty, value: boolean | number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setAll(properties: Record<string, boolean | number>): void;
}

export class BlockPalette {
    /**
     * @throws This function can throw errors.
     *
     * {@link minecraftcommon.ArgumentOutOfBoundsError}
     */
    getItem(index: number): IBlockPaletteItem;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link minecraftcommon.ArgumentOutOfBoundsError}
     */
    removeItemAt(index: number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    removeItems(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link minecraftcommon.ArgumentOutOfBoundsError}
     */
    setItem(blockPaletteItem: IBlockPaletteItem, index: number): void;
}

export class BlockPaletteManager {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    addOrReplacePalette(paletteId: string, palette: BlockPalette): void;
    getPalette(paletteId: string): BlockPalette | undefined;
    getPaletteIdList(): string[];
    /**
     * @throws This function can throw errors.
     */
    getPaletteItem(paletteId: string, index: number): IBlockPaletteItem;
    getPrimaryPalette(): BlockPalette;
    /**
     * @throws This function can throw errors.
     */
    getSelectedBlockType(): minecraftserver.BlockType;
    getSelectedItem(): IBlockPaletteItem;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    removePalette(paletteId: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setPaletteItem(paletteId: string, index: number, item: IBlockPaletteItem): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setPrimaryPalette(paletteId: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setSelectedItem(item: IBlockPaletteItem): void;
}

export class BlockPaletteSelectedItemChangeAfterEvent {
    private constructor();
    readonly selectedPaletteItem: IBlockPaletteItem;
}

export class BlockPaletteSelectedItemChangeAfterEventSignal {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    subscribe(
        callback: (arg0: BlockPaletteSelectedItemChangeAfterEvent) => void,
    ): (arg0: BlockPaletteSelectedItemChangeAfterEvent) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    unsubscribe(callback: (arg0: BlockPaletteSelectedItemChangeAfterEvent) => void): void;
}

export class BlockUtilities {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    fillVolume(
        volume: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
        block?: minecraftserver.BlockPermutation | minecraftserver.BlockType | string,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    findObscuredBlocksWithinVolume(
        volume: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
    ): RelativeVolumeListBlockVolume;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getContiguousSelection(properties?: ContiguousSelectionProperties): RelativeVolumeListBlockVolume;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getDimensionLocationBoundingBox(): minecraftserver.BlockBoundingBox;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getDimensionMaxLocation(): minecraftserver.Vector3;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getDimensionMinLocation(): minecraftserver.Vector3;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getFacePreviewSelection(properties?: QuickExtrudeProperties): minecraftserver.ListBlockVolume;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    isHighPriorityFillBlock(
        block: minecraftserver.BlockPermutation | minecraftserver.BlockType | string,
        location: minecraftserver.Vector3,
    ): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    isLocationInsideCurrentDimensionBounds(
        locationOrVolumeOrBounds: 
            | minecraftserver.BlockBoundingBox
            | minecraftserver.BlockVolumeBase
            | RelativeVolumeListBlockVolume
            | minecraftserver.Vector3,
    ): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    quickExtrude(properties?: QuickExtrudeProperties): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    shrinkWrapVolume(
        volume: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
    ): RelativeVolumeListBlockVolume;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    trimVolumeToFitContents(
        volume: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
        retainMarqueeAfterTrimming: boolean,
        ignoreLiquid: boolean,
        ignoreNoCollision: boolean,
        blockMask?: BlockMaskList,
    ): RelativeVolumeListBlockVolume;
}

export class BlockUtilityShapeVolumeOptionsCone {
    constructor(
        width: number,
        height: number,
        depth: number,
        rotX?: number,
        rotY?: number,
        rotZ?: number,
        isHollow?: boolean,
        thickness?: number,
    );
}

export class BlockUtilityShapeVolumeOptionsCuboid {
    constructor(
        width: number,
        height: number,
        depth: number,
        rotX?: number,
        rotY?: number,
        rotZ?: number,
        isHollow?: boolean,
        thickness?: number,
    );
}

export class BlockUtilityShapeVolumeOptionsCylinder {
    constructor(
        width: number,
        height: number,
        depth: number,
        rotX?: number,
        rotY?: number,
        rotZ?: number,
        isHollow?: boolean,
        thickness?: number,
    );
}

export class BlockUtilityShapeVolumeOptionsEllipsoid {
    constructor(
        width: number,
        height: number,
        depth: number,
        rotX?: number,
        rotY?: number,
        rotZ?: number,
        isHollow?: boolean,
        thickness?: number,
    );
}

export class BlockUtilityShapeVolumeOptionsPyramid {
    constructor(
        width: number,
        height: number,
        depth: number,
        rotX?: number,
        rotY?: number,
        rotZ?: number,
        isHollow?: boolean,
        thickness?: number,
    );
}

export class BlockUtilityTasks {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createShapeVolume(
        options: 
            | BlockUtilityShapeVolumeOptionsCone
            | BlockUtilityShapeVolumeOptionsCuboid
            | BlockUtilityShapeVolumeOptionsCylinder
            | BlockUtilityShapeVolumeOptionsEllipsoid
            | BlockUtilityShapeVolumeOptionsPyramid,
        maxBlocksPerTick?: number,
    ): VolumeTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    extrude(
        location: minecraftserver.Vector3,
        direction?: BlockUtilityExtrudeDirection,
        faceRadius?: number,
        layerCount?: number,
        isShrink?: boolean,
        criteria?: BlockUtilityFloodMatchCriteria,
        customBlockList?: string[],
        maxBlocksPerTick?: number,
        buildGeometry?: boolean,
        tolerance?: number,
        faceVolume?: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
    ): VolumeTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    fillVolume(
        volume: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
        block?: minecraftserver.BlockPermutation | minecraftserver.BlockType | string,
        maxBlocksPerTick?: number,
    ): NumberTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    findObscuredBlocksWithinVolume(
        volume: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
        maxBlocksPerTick?: number,
    ): VolumeTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    floodSearch(
        location: minecraftserver.Vector3,
        criteria?: BlockUtilityFloodMatchCriteria,
        radius?: number,
        customBlockList?: string[],
        maxResultBlocks?: number,
        maxBlocksPerTick?: number,
        directionMask?: number,
    ): VolumeTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    generateManifest(
        volume: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
        maxBlocksPerTick?: number,
    ): ManifestTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    replaceBlocksInSelection(
        volume: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
        fromBlockIdentifier: string,
        toBlock?: minecraftserver.BlockPermutation | minecraftserver.BlockType | string,
        maxBlocksPerTick?: number,
    ): NumberTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    shrinkWrapVolume(
        volume: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
        maxBlocksPerTick?: number,
    ): VolumeTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    trimVolumeToFitContents(
        volume: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
        retainMarqueeAfterTrimming: boolean,
        ignoreLiquid: boolean,
        ignoreNoCollision: boolean,
        blockMask?: BlockMaskList,
        maxBlocksPerTick?: number,
    ): VolumeTaskPromise;
}

export class BrushShapeManager {
    private constructor();
    readonly activeBrushVolume?: RelativeVolumeListBlockVolume;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    activateBrushTool(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    beginPainting(onComplete: (arg0: PaintCompletionState) => void, pendingTransaction?: PendingTransaction): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    clearBlockStateOverrides(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    deactivateBrushTool(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    disableItemPlacement(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    enableItemPlacement(itemType: minecraftserver.ItemType, data?: number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    endPainting(cancelled: boolean): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getBrushShapeOffset(): minecraftserver.Vector3;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getDirectionalPlacementMode(): BrushDirectionalPlacementMode;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getInverseEraseMode(): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    isBrushPaintBusy(): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    pushBlockStateOverride(stateName: string, stateValue: boolean | number | string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setBlockFacePlacementBasedOnCamera(enabled: boolean): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setBrushMask(mask: BlockMaskList): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setBrushShape(shape: minecraftserver.Vector3[] | RelativeVolumeListBlockVolume): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setBrushShapeOffset(offset: minecraftserver.Vector3): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setBrushShapeVisible(visible: boolean): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setDirectionalPlacementMode(directionalPlacementMode: BrushDirectionalPlacementMode): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setElevationBrushRadius(elevationBrushRadius: number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setElevationFalloff(elevationFalloff: number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setElevationMode(elevationMode: BrushElevationMode): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setElevationSampleLayers(elevationSampleLayers: number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setFlattenMode(flattenMode: FlattenMode): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setFlattenSmoothing(flattenSmoothing: number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setFloorBlockOverride(floorBlockOverride: boolean): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setInverseEraseMode(inverseEraseMode: boolean): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setPendingTransaction(pendingTransaction?: PendingTransaction): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setTerrainStrength(terrainStrength: number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    singlePaint(onComplete: (arg0: PaintCompletionState) => void, pendingTransaction?: PendingTransaction): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    switchBrushPaintMode(paintMode: PaintMode): void;
}

export class ClientFilesystem {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    chooseFile(options: FileSelectorOptions): Promise<string>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    chooseSaveFile(options: FileSelectorOptions): Promise<SaveFileHandle>;
}

export class ClientInteractiveTools {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    activateExtrude(options: ExtrudeInteractiveToolOptions): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    activateFlood(targetLocation: minecraftserver.Vector3, options: FloodInteractiveToolOptions): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    activateSmartFill(options: SmartFillInteractiveToolOptions): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    applyExtrude(result: ExtrudeInteractiveToolResult): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    commitExtrude(target: minecraftserver.Vector3, face: number): Promise<ExtrudeInteractiveToolResult>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    commitSmartFill(target: minecraftserver.Vector3, face: number): Promise<RelativeVolumeListBlockVolume>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    deactivate(): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    resume(): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    supportsExtrude(): Promise<boolean>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    supportsFlood(): Promise<boolean>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    supportsSmartFill(): Promise<boolean>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateExtrude(options: ExtrudeInteractiveToolOptions): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateFlood(targetLocation: minecraftserver.Vector3, options: FloodInteractiveToolOptions): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateSmartFill(options: SmartFillInteractiveToolOptions): Promise<void>;
}

export class ClipboardChangeAfterEvent {
    private constructor();
    readonly isPrimary: boolean;
    readonly itemId: string;
}

export class ClipboardChangeAfterEventSignal {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    subscribe(callback: (arg0: ClipboardChangeAfterEvent) => void): (arg0: ClipboardChangeAfterEvent) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    unsubscribe(callback: (arg0: ClipboardChangeAfterEvent) => void): void;
}

export class ClipboardItem {
    private constructor();
    readonly id: string;
    readonly isEmpty: boolean;
    readonly normalizedOrigin: minecraftserver.Vector3;
    readonly originalWorldLocation: minecraftserver.Vector3;
    readonly size: minecraftserver.Vector3;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    clear(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getPredictedWriteVolume(
        location: minecraftserver.Vector3,
        options?: ClipboardWriteOptions,
    ): RelativeVolumeListBlockVolume;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    readFromStructure(structure: EditorStructure): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link Error}
     *
     * {@link minecraftcommon.InvalidArgumentError}
     */
    readFromWorld(
        source: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
        options?: ClipboardReadOptions,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link minecraftcommon.ArgumentOutOfBoundsError}
     *
     * {@link Error}
     *
     * {@link minecraftcommon.InvalidArgumentError}
     */
    writeToWorld(
        location: minecraftserver.Vector3,
        options?: ClipboardWriteOptions,
        transaction?: PendingTransaction,
    ): boolean;
}

export class ClipboardManager {
    private constructor();
    /**
     * @throws This property can throw when used.
     */
    readonly clipboard: ClipboardItem;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    create(): ClipboardItem;
}

// @ts-ignore
export class CommentEntityAnnotationInstance extends AnnotationInstance {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    anchorOrientation: AnnotationAnchorOrientation;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    body: string;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    bodyTextColor: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    bodyTextSize: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    facing: AnnotationFacing;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    rotation?: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    showBody: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    showTitle: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    titleColor: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    titleTextSize: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    widthLimit: number;
}

export class CurrentThemeChangeAfterEvent {
    private constructor();
    readonly id: string;
}

export class CurrentThemeChangeAfterEventSignal {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    subscribe(callback: (arg0: CurrentThemeChangeAfterEvent) => void): (arg0: CurrentThemeChangeAfterEvent) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    unsubscribe(callback: (arg0: CurrentThemeChangeAfterEvent) => void): void;
}

export class CurrentThemeColorChangeAfterEvent {
    private constructor();
    readonly color: minecraftserver.RGBA;
    readonly colorKey: string;
}

export class CurrentThemeColorChangeAfterEventSignal {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    subscribe(
        callback: (arg0: CurrentThemeColorChangeAfterEvent) => void,
    ): (arg0: CurrentThemeColorChangeAfterEvent) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    unsubscribe(callback: (arg0: CurrentThemeColorChangeAfterEvent) => void): void;
}

export class Cursor {
    private constructor();
    /**
     * @throws This property can throw when used.
     */
    readonly faceDirection: number;
    /**
     * @throws This property can throw when used.
     */
    readonly isVisible: boolean;
    /**
     * @throws This property can throw when used.
     */
    readonly maxViewBlockDistance: number;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getCollisionPoint(): minecraftserver.Vector3;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getDefaultProperties(): CursorProperties;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getPosition(): minecraftserver.Vector3;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getProperties(): CursorProperties;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getRay(): CursorRay;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    hide(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    moveBy(offset: minecraftserver.Vector3): minecraftserver.Vector3;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    popPropertiesById(identifier: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    pushPropertiesById(properties: CursorProperties, identifier: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    resetToDefaultState(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setProperties(properties: CursorProperties): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    show(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updatePropertiesById(properties: CursorProperties, identifier?: string): void;
}

export class CursorPropertiesChangeAfterEvent {
    private constructor();
    readonly identifier?: string;
    readonly position?: CursorPosition;
    readonly properties: CursorProperties;
}

export class CursorPropertyChangeAfterEventSignal {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    subscribe(
        callback: (arg0: CursorPropertiesChangeAfterEvent) => void,
    ): (arg0: CursorPropertiesChangeAfterEvent) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    unsubscribe(callback: (arg0: CursorPropertiesChangeAfterEvent) => void): void;
}

export class CustomBiomeSource {
    private constructor();
    readonly id: string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    destroy(): void;
    /**
     * @throws This function can throw errors.
     */
    getBiomeAt(pos: minecraftserver.Vector3): minecraftserver.BiomeType;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    recalculateBiomes(newBiomes: CustomBiomeConfig[]): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateColor(biomeName: string, color: minecraftserver.RGBA): void;
}

export class CustomDimensionManager {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addDimension(dimensionName: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getCustomDimensionIds(): string[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    removeDimension(dimensionName: string): void;
}

export class DataStore {
    private constructor();
    readonly actionBarContainer: DataStoreActionBarContainer;
    readonly actionContainer: DataStoreActionContainer;
    readonly afterEvents: DataStoreAfterEvents;
    readonly contentBadgeContainer: DataStoreContentBadgeContainer;
    readonly menuContainer: DataStoreMenuContainer;
    readonly modalToolContainer: DataStoreModalToolContainer;
    readonly paneContainer: DataStorePaneContainer;
    readonly statusBarContainer: DataStoreStatusBarContainer;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    sendNetworkEvent(dataTag: string, payload: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    sendNotificationEvent(dataTag: string, payload: string): void;
}

export class DataStoreActionBarContainer {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getItemPayload(id: string): string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getItemProperty(id: string, property: string): boolean | number | string | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    hasItemPayload(id: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    hasItemProperty(id: string, property: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    registerItem(id: string, payload: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    unregisterItem(id: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateRegisteredItem(id: string, payload: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateRegisteredItemProperty(id: string, payload: string, property: string): void;
}

export class DataStoreActionContainer {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    bindActionToControl(controlId: string, actionPayload: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    removeActionFromControl(controlId: string, actionPayload?: string): void;
}

export class DataStoreAfterEvents {
    private constructor();
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly payloadReceived: DataStorePayloadAfterEventSignal;
}

export class DataStoreContentBadgeContainer {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    registerBadge(id: string, iteration: number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    unregisterBadge(id: string): void;
}

export class DataStoreMenuContainer {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createItem(id: string, payload: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    destroyItem(id: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getPayload(id: string): string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getProperty(id: string, property: string): boolean | number | string | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    hasPayload(id: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    hasProperty(id: string, property: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateItem(id: string, payload: string): void;
}

export class DataStoreModalToolActivationChangedEvent {
    private constructor();
    readonly isActive: boolean;
    readonly toolId?: string;
}

export class DataStoreModalToolActivationChangedEventSignal {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    subscribe(
        callback: (arg0: DataStoreModalToolActivationChangedEvent) => void,
    ): (arg0: DataStoreModalToolActivationChangedEvent) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    unsubscribe(callback: (arg0: DataStoreModalToolActivationChangedEvent) => void): void;
}

export class DataStoreModalToolChangeRequestedEvent {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    cancel: boolean;
    readonly nextToolId?: string;
    readonly previousToolId?: string;
}

export class DataStoreModalToolChangeRequestedEventSignal {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    subscribe(
        callback: (arg0: DataStoreModalToolChangeRequestedEvent) => void,
    ): (arg0: DataStoreModalToolChangeRequestedEvent) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    unsubscribe(callback: (arg0: DataStoreModalToolChangeRequestedEvent) => void): void;
}

export class DataStoreModalToolContainer {
    private constructor();
    readonly toolActivationChanged: DataStoreModalToolActivationChangedEventSignal;
    readonly toolChangeRequested: DataStoreModalToolChangeRequestedEventSignal;
    getSelectedTool(): string | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getSortOrder(groupId: string): string[] | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getToolPayload(id: string): string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getToolProperty(id: string, property: string): boolean | number | string | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    hasToolPayload(id: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    hasToolProperty(id: string, property: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    registerTool(id: string, payload: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    unregisterTool(id: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateRegisteredTool(id: string, payload: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateRegisteredToolProperty(id: string, payload: string, property: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateSelectedTool(toolId?: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateSortOrder(groupId: string, sortOrder?: string[]): void;
}

export class DataStorePaneContainer {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createPane(id: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    destroyPane(id: string): void;
}

export class DataStorePayloadAfterEvent {
    private constructor();
    readonly dataTag: string;
    readonly payload: string;
}

export class DataStorePayloadAfterEventSignal {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    subscribe(callback: (arg0: DataStorePayloadAfterEvent) => void): (arg0: DataStorePayloadAfterEvent) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    unsubscribe(callback: (arg0: DataStorePayloadAfterEvent) => void): void;
}

export class DataStoreStatusBarContainer {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getItemPayload(id: string): string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getItemProperty(id: string, property: string): boolean | number | string | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    hasItemPayload(id: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    hasItemProperty(id: string, property: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    registerItem(id: string, payload: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    unregisterItem(id: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateRegisteredItem(id: string, payload: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateRegisteredItemProperty(id: string, payload: string, property: string): void;
}

export class DataTransferBiomeConfigData {
    private constructor();
    readonly atmospheric: string;
    readonly colorGrading: string;
    readonly cubemap: string;
    readonly identifier: string;
    readonly lightingGroup: string;
    readonly water: string;
}

export class DataTransferCreateSettingResponse {
    private constructor();
    readonly message: string;
    readonly success: boolean;
}

export class DataTransferExportConfigsResponse {
    private constructor();
    readonly message?: string;
    readonly packPath: string;
    readonly success: boolean;
}

export class DataTransferManager {
    private constructor();
    /**
     * @throws This property can throw when used.
     */
    readonly isDeferredExperimentEnabled: boolean;
    /**
     * @throws This function can throw errors.
     */
    changeBiomeMapping(biomeIdentifier: string, collectionUniqueId: string, identifier: string): void;
    /**
     * @throws This function can throw errors.
     */
    closeSession(collectionUniqueId: string): void;
    /**
     * @throws This function can throw errors.
     */
    createSetting(
        collectionUniqueId: string,
        identifier: string,
        jsonData: string,
        lockToBiome: boolean,
    ): Promise<DataTransferCreateSettingResponse>;
    /**
     * @throws This function can throw errors.
     */
    exportAllConfigsToPack(packName: string): Promise<DataTransferExportConfigsResponse>;
    /**
     * @throws This function can throw errors.
     */
    getRegisteredAccessors(): DataTransferCollectionNameData[];
    /**
     * @throws This function can throw errors.
     */
    openSession(collectionUniqueId: string): void;
    /**
     * @throws This function can throw errors.
     */
    requestBiomeConfig(biomeIdentifier: string): Promise<DataTransferBiomeConfigData>;
    /**
     * @throws This function can throw errors.
     */
    requestData(
        collectionUniqueId: string,
        options?: DataTransferRequestDataOptions,
    ): Promise<DataTransferRequestResponse>;
    /**
     * @throws This function can throw errors.
     */
    requestDefaultBiomeConfig(biomeIdentifier: string): Promise<DataTransferBiomeConfigData>;
    /**
     * @throws This function can throw errors.
     */
    requestIdentifiers(collectionUniqueId: string): Promise<DataTransferRequestIdentifiersResponse>;
    /**
     * @throws This function can throw errors.
     */
    sendData(collectionUniqueId: string, jsonData: string, options?: DataTransferSendDataOptions): void;
    /**
     * @throws This function can throw errors.
     */
    sendDataToClipboard(jsonData: string): void;
}

export class DataTransferRequestIdentifiersResponse {
    private constructor();
    readonly identifiers: string[];
    readonly lockedToBiome: boolean;
}

export class DataTransferRequestResponse {
    private constructor();
    readonly collectionName: string;
    readonly data: string;
    readonly schema: string;
}

// @ts-ignore
export class DrawingAnnotationInstance extends AnnotationInstance {
    private constructor();
    readonly lineSegments: DrawingAnnotationLineSegment[];
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    notes: string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    addLineSegment(segment: DrawingAnnotationLineSegment): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getBlockBounds(): minecraftserver.BlockBoundingBox | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    removeLineSegment(segmentIndex: number): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    updateLineSegment(segmentIndex: number, settings: DrawingAnnotationLineSegmentSettings): boolean;
}

export class EditorConstants {
    private constructor();
    readonly maxBlockVolume: number;
    readonly maxDynamicSelectionSize: minecraftserver.Vector3;
    readonly maxSelectionSize: minecraftserver.Vector3;
    readonly maxStructureOffset: minecraftserver.Vector3;
    readonly minStructureOffset: minecraftserver.Vector3;
}

export class EditorStructure {
    private constructor();
    /**
     * @throws This property can throw when used.
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    readonly description: string;
    /**
     * @throws This property can throw when used.
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    readonly displayName: string;
    readonly id: string;
    readonly isValid: boolean;
    /**
     * @throws This property can throw when used.
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    readonly normalizedOrigin: minecraftserver.Vector3;
    /**
     * @throws This property can throw when used.
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    readonly notes: string;
    /**
     * @throws This property can throw when used.
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    readonly offset: minecraftserver.Vector3;
    /**
     * @throws This property can throw when used.
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    readonly originalWorldLocation: minecraftserver.Vector3;
    /**
     * @throws This property can throw when used.
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    readonly size: minecraftserver.Vector3;
    /**
     * @throws This property can throw when used.
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    readonly structureFullName: string;
    /**
     * @throws This property can throw when used.
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    readonly structureName: string;
    /**
     * @throws This property can throw when used.
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    readonly structureNamespace: string;
    /**
     * @throws This function can throw errors.
     *
     * {@link minecraftcommon.InvalidArgumentError}
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    getBlockPermutation(location: minecraftserver.Vector3): minecraftserver.BlockPermutation | undefined;
    /**
     * @throws This function can throw errors.
     *
     * {@link minecraftcommon.InvalidArgumentError}
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    getIsWaterlogged(location: minecraftserver.Vector3): boolean;
    /**
     * @throws This function can throw errors.
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    getTags(): string[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link minecraftcommon.InvalidArgumentError}
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    setBlockPermutation(
        location: minecraftserver.Vector3,
        blockPermutation: minecraftserver.BlockPermutation,
        waterlogged?: boolean,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link minecraftserver.InvalidStructureError}
     */
    setTags(tags: string[]): void;
}

export class EditorStructureManager {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createEmpty(fullName: string, size: minecraftserver.Vector3): EditorStructure;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createFromClipboardItem(item: ClipboardItem, fullName: string): EditorStructure;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link Error}
     *
     * {@link minecraftcommon.InvalidArgumentError}
     */
    createFromWorld(
        fullName: string,
        source: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
        options?: EditorStructureCreateOptions,
    ): EditorStructure;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    deleteStructure(id: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getExistingTags(): string[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getStructure(id: string): EditorStructure;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    searchStructures(options?: EditorStructureSearchOptions): EditorStructure[];
}

export class ExportManager {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    beginExportProject(options: GameOptions, bakeLayouts?: boolean): Promise<ExportResult>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    cancelExportProject(): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    canExportProject(): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getExportProgress(): ExportProgress | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getGameOptions(useDefault?: boolean): GameOptions;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getGameVersion(): string;
}

export class Extension {
    private constructor();
    readonly defaultToolGroupId: string;
    readonly description: string;
    readonly name: string;
    readonly notes: string;
}

export class ExtensionContext {
    private constructor();
    readonly afterEvents: ExtensionContextAfterEvents;
    readonly blockPalette: BlockPaletteManager;
    readonly blockUtilities: BlockUtilities;
    readonly blockUtilityTasks: BlockUtilityTasks;
    readonly brushShapeManager: BrushShapeManager;
    readonly clipboardManager: ClipboardManager;
    readonly cursor: Cursor;
    readonly extensionInfo: Extension;
    readonly guidePlaneManager: GuidePlaneManager;
    readonly minimapManager: MinimapManager;
    readonly player: minecraftserver.Player;
    readonly selectionManager: SelectionManager;
    readonly settings: SettingsManager;
    readonly structureManager: EditorStructureManager;
    readonly transactionManager: TransactionManager;
    readonly widgetManager: WidgetManager;
}

export class ExtensionContextAfterEvents {
    private constructor();
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly blockPaletteSelectedItemChange: BlockPaletteSelectedItemChangeAfterEventSignal;
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly clipboardChange: ClipboardChangeAfterEventSignal;
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly currentThemeChange: CurrentThemeChangeAfterEventSignal;
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly currentThemeColorChange: CurrentThemeColorChangeAfterEventSignal;
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly cursorPropertyChange: CursorPropertyChangeAfterEventSignal;
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly modeChange: ModeChangeAfterEventSignal;
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly SelectionChange: SelectionChangeAfterEventSignal;
}

export class ExtrudeInteractiveToolResult {
    private constructor();
    readonly affectedVolume: RelativeVolumeListBlockVolume;
}

export class FeatureFlagManager {
    private constructor();
    readonly isHost: boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getFlag(name: string): boolean | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getFlagCategory(name: string): string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getFlagDescription(name: string): string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getFlagNames(): string[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    isFlagReadOnly(name: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    registerFlag(name: string, defaultValue: boolean, category: string, description: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setFlag(name: string, value: boolean): void;
}

export class FloodResult {
    private constructor();
    readonly blockCount: number;
    readonly blockLimitReached: boolean;
    readonly loweringWater: boolean;
    readonly max: minecraftserver.Vector3;
    readonly min: minecraftserver.Vector3;
    readonly operation: FloodOperation;
    readonly targetLocation: minecraftserver.Vector3;
    readonly valid: boolean;
}

// @ts-ignore
export class FloodResultTaskPromise extends TaskPromiseBase {
    private constructor();
    readonly promise: Promise<FloodResult>;
}

export class FloodSession {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    apply(
        result: FloodResult,
        applyLava: boolean,
        allowTruncatedResult: boolean,
        transactionName: string,
        maxBlocksPerTick?: number,
    ): VoidTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    calculate(
        targetLocation: minecraftserver.Vector3,
        currentWaterLevel: number,
        maxBlocksPerTick?: number,
    ): FloodResultTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    commit(targetLocation: minecraftserver.Vector3, currentWaterLevel: number): Promise<FloodResult>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    dispose(): void;
}

export class FloodTools {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createSession(location: minecraftserver.Vector3): FloodSession;
}

export class GraphicsSettings {
    private constructor();
    get(property: GraphicsSettingsProperty): boolean | number | string | undefined;
    getAll(): Record<string, boolean | number | string>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    set(property: GraphicsSettingsProperty, value: boolean | number | string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setAll(properties: Record<string, boolean | number | string>): void;
}

export class GuidePlaneManager {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    allPlanesVisible: boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addPlane(
        origin: minecraftserver.Vector3,
        normal: minecraftserver.Vector3,
        visible: boolean,
        outlineColor: minecraftserver.RGBA,
        fillColor: minecraftserver.RGBA,
    ): string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addTransientPlane(origin: minecraftserver.Vector3, normal: minecraftserver.Vector3): string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getPlane(planeId: string): GuidePlane | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getPlanes(): GuidePlane[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    removePlane(planeId: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setPlaneColors(planeId: string, outlineColor: minecraftserver.RGBA, fillColor: minecraftserver.RGBA): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setPlaneNormal(planeId: string, normal: minecraftserver.Vector3): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setPlaneOrigin(planeId: string, origin: minecraftserver.Vector3): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setPlaneVisibility(planeId: string, visible: boolean): void;
}

export class IBlockPaletteItem {
    private constructor();
    getBlock(): minecraftserver.BlockType | undefined;
    getDisplayName(): string | undefined;
    getType(): BlockPaletteItemType;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setBlock(block: minecraftserver.BlockPermutation | minecraftserver.BlockType | string): void;
}

export class InputService {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    focusViewport(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getKeyBindingProcessingState(contextId: string, bindingId: string): number | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    registerBindingCategory(id: string, label: string, order: number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    registerKeyBinding(
        contextId: string,
        bindingId: string,
        key: number,
        modifier: InputModifier,
        info: InputBindingInfo,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    registerMouseBinding(contextId: string, bindingId: string, mouseAction: MouseActionCategory): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setMouseIcon(contextId: string, mouseIcon?: MouseCursorIconType): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    tryGetBindingCategoryInfo(id: string): BindingCategoryInfo | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    unregisterBindingCategory(id: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    unregisterKeyBinding(contextId: string, bindingId: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    unregisterMouseBinding(contextId: string, bindingId: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateKeyBindingProcessingState(contextId: string, bindingId: string, state?: number): void;
}

export class InternalPersistenceManager {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createGroup(namespacedName: string, options: PersistenceGroupCreationOptions): PersistenceGroup;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    deleteGroup(namespacedName: string, options: PersistenceGroupCreationOptions): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    disposeAllGroups(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    fetchGroups(options: PersistenceQueryGroupOptions): PersistenceGroup[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getGroup(namespacedName: string, options: PersistenceGroupCreationOptions): PersistenceGroup | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getOrCreateGroup(namespacedName: string, options: PersistenceGroupCreationOptions): PersistenceGroup;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    requestClientGroup(
        namespacedName: string,
        options: PersistenceGroupCreationOptions,
        callback: (arg0: PersistenceGroup) => void,
    ): void;
}

export class InternalPlayerServiceContext {
    private constructor();
    readonly annotationManager: AnnotationManager;
    readonly clientFilesystem: ClientFilesystem;
    readonly clientInteractiveTools: ClientInteractiveTools;
    readonly dataStore: DataStore;
    readonly dataTransfer: DataTransferManager;
    readonly exportManager: ExportManager;
    readonly featureFlags: FeatureFlagManager;
    readonly floodTool: FloodTools;
    readonly input: InputService;
    readonly internalPersistenceManager: InternalPersistenceManager;
    readonly jigsawService: JigsawService;
    readonly meshCacheManager: MeshCacheManager;
    readonly playtest: PlaytestManager;
    readonly prefabManager: PrefabManager;
    readonly realmsService: RealmsService;
    readonly regionManager: PlayerProjectRegionManager;
    readonly studioBridge: StudioBridgeEditSessionManager;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    runCoroutineWatchdogStressTest(): VoidTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    runLongRunningTaskBurstTest(durationSeconds: number, taskCount: number, maxStaggerSeconds: number): VoidTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    runLongRunningTaskTest(durationSeconds: number): VoidTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    runLongRunningTaskTestClient(durationSeconds: number): void;
}

export class JigsawService {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    deleteRegistryData(registryName: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    generateJigsaw(
        registryName: string,
        startingPool: string,
        startTarget: string,
        seed: minecraftserver.Vector3,
        depth: number,
        maxHorizontalDistanceFromCenter: number,
        validateRegistry: boolean,
        clipboardItem: ClipboardItem,
    ): Promise<EditorJigsawSection[]>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getEmptyRegistryFiles(): Record<string, string>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getExportLocation(): string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getJigsawBlockData(pos: minecraftserver.Vector3): JigsawBlockData;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getRegistryData(registryName: string): Record<string, EditorRegistryFile[]>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getRegistryList(): string[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    setJigsawBlockData(pos: minecraftserver.Vector3, jigsawData: JigsawBlockData): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setRegistryData(
        registryName: string,
        processorData: EditorRegistryFile[],
        structureData: EditorRegistryFile[],
        structureSetData: EditorRegistryFile[],
        templatePoolData: EditorRegistryFile[],
    ): Promise<string[]>;
}

export class LeasedAnnotationInstance {
    private constructor();
    readonly instance: AnnotationInstance;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    dispose(): void;
}

export class Logger {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    debug(message: LocalizationEntry | string, properties?: LogProperties): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    error(message: LocalizationEntry | string, properties?: LogProperties): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    info(message: LocalizationEntry | string, properties?: LogProperties): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    warning(message: LocalizationEntry | string, properties?: LogProperties): void;
}

// @ts-ignore
export class ManifestTaskPromise extends TaskPromiseBase {
    private constructor();
    readonly promise: Promise<BlockUtilityManifest>;
}

export class MeshCacheManager {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    cancelPlacement(requestId: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    commitToWorld(meshId: string, options: MeshPlacementOptions): Promise<MeshPlacementResult>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getColorSources(meshId: string, maxColorCount: number): MeshColorSource[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getMeshList(): MeshInfo[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    loadMesh(filePath: string, options?: MeshLoadOptions): Promise<MeshInfo>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    unloadMesh(meshId: string): void;
}

export class MinecraftEditor {
    private constructor();
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly afterEvents: ProjectAfterEvents;
    readonly constants: EditorConstants;
    /**
     * @throws This property can throw when used.
     */
    readonly log: Logger;
    readonly simulation: SimulationState;
    readonly worldGeneratorType?: WorldGeneratorType;
}

export class MinecraftEditorInternal {
    private constructor();
    readonly customDimensionManager: CustomDimensionManager;
    readonly isNewLevel: boolean;
    readonly isRealmsServer: boolean;
    readonly regionManager: ProjectRegionManager;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createCustomBiomeSource(config: CustomBiomeSourceConfig): CustomBiomeSource;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    fillBiomes(
        dimension: minecraftserver.Dimension,
        volume: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
        biome: minecraftserver.BiomeType,
        options?: BiomeFillOptions,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    fireTelemetryEvent(player: minecraftserver.Player, source: string, eventName: string, metadata: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getPlayerServices(player: minecraftserver.Player): InternalPlayerServiceContext;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    registerExtension(
        extensionName: string,
        activationFunction: (arg0: ExtensionContext) => void,
        sessionLifecycleFunction: (arg0: ExtensionContext) => void,
        shutdownFunction: (arg0: ExtensionContext) => void,
        options?: ExtensionOptionalParameters,
    ): Extension;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    reloadEditor(): void;
}

export class MinimapItem {
    private constructor();
    readonly freeCenter: minecraftserver.VectorXZ;
    readonly id: string;
    readonly isActive: boolean;
    readonly yLevel: number;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addCustomMarker(iconIdentifier: string, data: MinimapMarkerData[], dimensionId: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addLocationMarker(data: MinimapMarkerData[], dimensionId: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addMultiplayerMarker(): void;
    getMarkerTypes(): MinimapMarkerType[];
    /**
     * @throws This function can throw errors.
     */
    getPlayerColor(playerId: string): minecraftserver.RGBA;
    hasCustomGroup(iconIdentifier: string): boolean;
    hasMarkerOfType(type: MinimapMarkerType): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    removeAllCustomMarkers(dimensionId: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    removeCustomMarker(iconIdentifier: string, dimensionId: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    removeLocationMarker(dimensionId: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    removeMultiplayerMarker(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setActive(active: boolean): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setFreeCenter(center: minecraftserver.VectorXZ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setSize(mapWidth: number, mapHeight: number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setTrackingMode(mode: MinimapTrackingMode): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setViewType(viewType: MinimapViewType): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setYLevel(yLevel: number): void;
}

export class MinimapManager {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createMinimap(
        viewType: MinimapViewType,
        mapWidth: number,
        mapHeight: number,
        options?: MinimapCreateOptions,
    ): MinimapItem;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    destroyMinimap(minimapId: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getAllMinimapIds(): string[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getMinimap(minimapId: string): MinimapItem;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setVanillaBiomeColorMap(minimapId: string, colorMap: Record<string, minecraftserver.RGB>): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateVanillaColorMap(minimapId: string, biomeType: minecraftserver.BiomeType, color: minecraftserver.RGB): void;
}

export class ModeChangeAfterEvent {
    private constructor();
    readonly mode: EditorMode;
}

export class ModeChangeAfterEventSignal {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    subscribe(callback: (arg0: ModeChangeAfterEvent) => void): (arg0: ModeChangeAfterEvent) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    unsubscribe(callback: (arg0: ModeChangeAfterEvent) => void): void;
}

// @ts-ignore
export class NumberTaskPromise extends TaskPromiseBase {
    private constructor();
    readonly promise: Promise<number>;
}

export class PendingTransaction {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addEntityOperation(entity: minecraftserver.Entity, type: EntityOperationType): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addUserDefinedOperation(
        transactionHandler: UserDefinedTransactionOperationHandler,
        prevData: string,
        currentData: string,
        operationName?: string,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addVolumeListOperation(
        operationHandler: VolumeListTransactionOperationHandler,
        previous: RelativeVolumeListBlockVolume[],
        current: RelativeVolumeListBlockVolume[],
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    commitTrackedChanges(): number;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    discard(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    discardTrackedChanges(): number;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    isValid(): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    submit(transactionHandler?: TransactionHandler): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    trackBlockChangeArea(from: minecraftserver.Vector3, to: minecraftserver.Vector3): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    trackBlockChangeList(locations: minecraftserver.Vector3[]): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    trackBlockChangeVolume(blockVolume: minecraftserver.BlockVolumeBase): boolean;
}

export class PersistenceGroup {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createItem(itemName: string, defaultJsonValue?: string): PersistenceGroupItem;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    deleteItem(itemName: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    dispose(): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    disposeAllGroupItems(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    disposeGroupItem(key: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    fetchItem(itemName: string): PersistenceGroupItem | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getOrCreateItem(itemName: string, defaultJsonValue?: string): PersistenceGroupItem;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    listItems(): string[];
}

export class PersistenceGroupItem {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    commit(): void;
    /**
     * @throws This function can throw errors.
     */
    getAsJSON(): string;
    /**
     * @throws This function can throw errors.
     */
    getKey(): string;
    /**
     * @throws This function can throw errors.
     */
    getValue(): string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setValue(value: string): void;
}

export class PlayerProjectRegionManager {
    private constructor();
    collectMetrics(): ProjectRegionGlobalMetrics;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    disposeAllRegions(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    disposeRegion(id: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getCursorRegion(): ProjectRegion;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getSelectionRegion(): ProjectRegion;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    leaseRegion(options: ProjectRegionOptions): ProjectRegion;
}

export class PlaytestManager {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    beginPlaytest(options: GameOptions, bakeLayouts?: boolean): Promise<PlaytestSessionResult>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    cancelPlaytest(): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getPlaytestProgress(): ExportProgress | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getPlaytestSessionAvailability(): PlaytestSessionResult;
}

// @ts-ignore
export class PrefabBakeTaskPromise extends TaskPromiseBase {
    private constructor();
    readonly promise: Promise<PrefabBakeResult>;
}

export class PrefabInstanceInteractionEvent {
    private constructor();
    readonly eventData: 
        | PrefabInstanceInteractionEventClicked
        | PrefabInstanceInteractionEventMoved
        | PrefabInstanceInteractionEventMoveRejected;
    readonly eventType: PrefabInstanceInteractionEventType;
    readonly instance: PrefabTemplateInstance;
}

export class PrefabInstanceTransactionOperation {
    constructor(prefabManager: PrefabManager, pendingTransaction: PendingTransaction);
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addCreateOperation(
        operationHandler: PrefabInstanceTransactionOperationHandler,
        instance: PrefabTemplateInstance,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addDeleteOperation(
        operationHandler: PrefabInstanceTransactionOperationHandler,
        instance: PrefabTemplateInstance,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addOperationHandler(
        transactionHandler: TransactionHandler,
        closure: (arg0: string, arg1: string) => void,
    ): PrefabInstanceTransactionOperationHandler;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    trackChange(operationHandler: PrefabInstanceTransactionOperationHandler, instance: PrefabTemplateInstance): boolean;
}

// @ts-ignore
export class PrefabInstanceTransactionOperationHandler extends TransactionOperationHandler {
    private constructor();
}

export class PrefabManager {
    private constructor();
    readonly instanceInteractionEvents: PrefabServiceInstanceInteractionEvent;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addPrefabInstanceOperationHandler(
        transactionHandler: TransactionHandler,
        closure: (arg0: string, arg1: string) => void,
    ): PrefabInstanceTransactionOperationHandler;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    bakeAllInstances(): PrefabBakeTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    bakeInstances(instances: PrefabTemplateInstance[]): PrefabBakeTaskPromise;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabServiceError}
     */
    beginCapturingMouseClicks(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabServiceError}
     */
    clearSelectedInstances(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link Error}
     *
     * {@link PrefabErrorInvalidName}
     *
     * {@link PrefabErrorInvalidTemplate}
     *
     * {@link PrefabServiceError}
     *
     * {@link PrefabTemplateExists}
     *
     * {@link PrefabTemplateNotFound}
     */
    cloneTemplate(
        templateOrMetadataToClone: PrefabTemplate | PrefabTemplateMetadata,
        newName: string,
        optionalNewDisplayName?: string,
    ): PrefabTemplate;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link Error}
     *
     * {@link PrefabErrorInvalidName}
     *
     * {@link PrefabErrorStringInvalidLength}
     *
     * {@link PrefabServiceError}
     */
    createTemplate(name: string, options?: PrefabServiceCreateTemplateOptions): PrefabTemplate;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidInstance}
     *
     * {@link PrefabServiceError}
     */
    deleteInstance(instance: PrefabTemplateInstance): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidName}
     *
     * {@link PrefabErrorInvalidTemplate}
     *
     * {@link PrefabServiceError}
     *
     * {@link PrefabTemplateNotFound}
     */
    deleteTemplate(templateOrMetadata: PrefabTemplate | PrefabTemplateMetadata): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidInstance}
     *
     * {@link PrefabServiceError}
     */
    deselectInstance(instance: PrefabTemplateInstance): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabServiceError}
     */
    endCapturingMouseClicks(): void;
    getBakeProgress(): PrefabBakeProgress | undefined;
    getBakeRecoveryProgress(): PrefabBakeProgress | undefined;
    getChangeRevision(): number;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabServiceError}
     */
    getInstanceById(instanceId: string): PrefabTemplateInstance | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link Error}
     *
     * {@link PrefabErrorInvalidName}
     *
     * {@link PrefabServiceError}
     *
     * {@link PrefabTemplateNotFound}
     */
    getTemplate(searchMetadata_or_fullyQualifiedName: PrefabTemplateMetadata | string): PrefabTemplate;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidInstance}
     *
     * {@link PrefabServiceError}
     */
    getTemplateInstances(templateOrMetadata: PrefabTemplate | PrefabTemplateMetadata): PrefabTemplateInstanceLocation[];
    /**
     * @throws This function can throw errors.
     *
     * {@link PrefabServiceError}
     */
    getTemplateList(): PrefabTemplateMetadata[];
    isBakeInProgress(): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidInstance}
     *
     * {@link PrefabServiceError}
     */
    selectInstance(instance: PrefabTemplateInstance, append: boolean): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link Error}
     *
     * {@link PrefabErrorInvalidInstance}
     *
     * {@link PrefabErrorInvalidTemplate}
     *
     * {@link PrefabServiceError}
     */
    validateInstancePlacement(
        templateOrMetadata: PrefabTemplate | PrefabTemplateMetadata,
        location: minecraftserver.Vector3,
        options?: ValidateInstancePlacementOptions,
    ): PrefabPlacementValidation;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidInstance}
     *
     * {@link PrefabServiceError}
     */
    validatePlacedInstanceBounds(instance: PrefabTemplateInstance): PrefabPlacementValidation;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidInstance}
     *
     * {@link PrefabServiceError}
     */
    validatePlacedInstanceBoundsAt(
        instance: PrefabTemplateInstance,
        location: minecraftserver.Vector3,
        options?: PrefabTemplateCreateInstanceOptions,
    ): PrefabPlacementValidation;
}

export class PrefabServiceInstanceInteractionEvent {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    subscribe(callback: (arg0: PrefabInstanceInteractionEvent) => void): (arg0: PrefabInstanceInteractionEvent) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    unsubscribe(callback: (arg0: PrefabInstanceInteractionEvent) => void): void;
}

export class PrefabTemplate {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    description: string;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    displayName: string;
    /**
     * @throws This property can throw when used.
     *
     * {@link PrefabErrorInvalidTemplate}
     *
     * {@link PrefabServiceError}
     */
    readonly instanceCount: number;
    /**
     * @throws This property can throw when used.
     *
     * {@link PrefabErrorInvalidTemplate}
     */
    readonly name: string;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    notes: string;
    /**
     * @throws This property can throw when used.
     *
     * {@link PrefabErrorInvalidTemplate}
     */
    readonly size: minecraftserver.Vector3;
    /**
     * @throws This property can throw when used.
     *
     * {@link PrefabErrorInvalidTemplate}
     */
    readonly source: PrefabSource;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link Error}
     *
     * {@link PrefabErrorInvalidStructure}
     *
     * {@link PrefabErrorInvalidTemplate}
     *
     * {@link PrefabErrorValueOutOfBounds}
     */
    addStructure(structure: EditorStructure, options?: PrefabTemplateAddStructureOptions): PrefabTemplateStructure;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link Error}
     *
     * {@link PrefabErrorInvalidInstance}
     *
     * {@link PrefabErrorInvalidTemplate}
     *
     * {@link PrefabServiceError}
     */
    createInstance(
        location: minecraftserver.Vector3,
        options?: PrefabTemplateCreateInstanceOptions,
    ): PrefabTemplateInstance;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidTemplate}
     */
    getMetadata(): PrefabTemplateMetadata;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidTemplate}
     */
    getTags(): string[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link Error}
     *
     * {@link PrefabErrorInvalidTemplate}
     */
    getTemplateStructures(): PrefabTemplateStructure[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidTemplate}
     *
     * {@link PrefabErrorInvalidTemplateStructure}
     */
    removeStructure(templateStructure: PrefabTemplateStructure): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidName}
     *
     * {@link PrefabErrorInvalidTemplate}
     *
     * {@link PrefabServiceError}
     *
     * {@link PrefabTemplateExists}
     */
    setName(newName: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidTemplate}
     *
     * {@link PrefabErrorInvalidTemplateStructure}
     */
    setStructureOrder(structureIds: string[]): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidTemplate}
     *
     * {@link PrefabErrorStringInvalidLength}
     *
     * {@link PrefabServiceError}
     */
    setTags(newTags: string[]): void;
}

export class PrefabTemplateInstance {
    private constructor();
    /**
     * @throws This property can throw when used.
     *
     * {@link PrefabErrorInvalidInstance}
     */
    readonly id: string;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    instanceMirror: minecraftserver.StructureMirrorAxis;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    instanceRotation: minecraftserver.StructureRotation;
    readonly isValid: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    location: minecraftserver.Vector3;
    /**
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidInstance}
     */
    getStructureRefs(): PrefabTemplateInstanceStructure[];
    /**
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidInstance}
     *
     * {@link PrefabErrorInvalidTemplate}
     *
     * {@link PrefabServiceError}
     */
    getTemplate(): PrefabTemplate;
    /**
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidInstance}
     */
    getWorldBounds(): PrefabTemplateInstanceBounds;
}

export class PrefabTemplateInstanceStructure {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    instanceMirror: minecraftserver.StructureMirrorAxis;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    instanceRotation: minecraftserver.StructureRotation;
    /**
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidInstance}
     *
     * {@link PrefabErrorInvalidTemplate}
     *
     * {@link PrefabErrorInvalidTemplateStructure}
     *
     * {@link PrefabServiceError}
     */
    getTemplateStructure(): PrefabTemplateStructure;
}

export class PrefabTemplateStructure {
    private constructor();
    /**
     * @throws This property can throw when used.
     *
     * {@link PrefabErrorInvalidTemplateStructure}
     */
    readonly id: string;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    instanceMirror: minecraftserver.StructureMirrorAxis;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    instanceOffset: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    instanceRotation: minecraftserver.StructureRotation;
    /**
     * @throws This property can throw when used.
     *
     * {@link PrefabErrorInvalidTemplateStructure}
     */
    readonly structureNormalizedOrigin: minecraftserver.Vector3;
    /**
     * @throws This property can throw when used.
     *
     * {@link PrefabErrorInvalidTemplateStructure}
     */
    readonly structureOffset: minecraftserver.Vector3;
    /**
     * @throws This property can throw when used.
     *
     * {@link PrefabErrorInvalidTemplateStructure}
     */
    readonly structureSize: minecraftserver.Vector3;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link PrefabErrorInvalidStructure}
     *
     * {@link PrefabErrorInvalidTemplateStructure}
     *
     * {@link PrefabServiceError}
     */
    getStructure(): EditorStructure;
}

// @ts-ignore
export class ProbabilityBlockPaletteItem extends IBlockPaletteItem {
    constructor(displayName?: string);
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addBlock(block: minecraftserver.BlockPermutation | minecraftserver.BlockType | string, weight: number): void;
    getBlocks(): WeightedBlock[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    removeBlockAt(index: number): void;
}

export class ProjectAfterEvents {
    private constructor();
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly simulationStateChange: SimulationStateChangeAfterEventSignal;
}

export class ProjectRegion {
    private constructor();
    /**
     * @throws This property can throw when used.
     */
    readonly availabilityMode: ProjectRegionAvailabilityMode;
    readonly id: string;
    readonly isValid: boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    dispose(): boolean;
    /**
     * @throws This function can throw errors.
     */
    getAvailableLocationFromRay(
        location: minecraftserver.Vector3,
        direction: minecraftserver.Vector3,
        options?: minecraftserver.BlockRaycastOptions,
    ): minecraftserver.Vector3 | undefined;
    /**
     * @throws This function can throw errors.
     */
    getBlock(location: minecraftserver.Vector3): minecraftserver.Block | undefined;
    /**
     * @throws This function can throw errors.
     */
    getBlockMapColor(location: minecraftserver.Vector3): minecraftserver.RGBA;
    /**
     * @throws This function can throw errors.
     */
    getBlockPermutation(location: minecraftserver.Vector3): minecraftserver.BlockPermutation;
    /**
     * @throws This function can throw errors.
     */
    getBlockTypeId(location: minecraftserver.Vector3): string;
    /**
     * @throws This function can throw errors.
     */
    getBounds(): minecraftserver.BlockBoundingBox;
    /**
     * @throws This function can throw errors.
     */
    isAirBlock(location: minecraftserver.Vector3): boolean;
    /**
     * @throws This function can throw errors.
     */
    isAreaAvailable(boundingBox: minecraftserver.BlockBoundingBox): boolean;
    /**
     * @throws This function can throw errors.
     */
    isAvailable(): boolean;
    /**
     * @throws This function can throw errors.
     */
    isBlockWaterLogged(location: minecraftserver.Vector3): boolean;
    /**
     * @throws This function can throw errors.
     */
    isLiquidBlock(location: minecraftserver.Vector3): boolean;
    /**
     * @throws This function can throw errors.
     */
    isLocationAvailable(location: minecraftserver.Vector3): boolean;
    /**
     * @throws This function can throw errors.
     */
    isSolidBlock(location: minecraftserver.Vector3): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    requestBlockOperationArea(
        volume: RelativeVolumeListBlockVolume,
        callback: (arg0: minecraftserver.BlockLocationIterator) => void,
    ): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    requestExpandToContain(extentX: minecraftcommon.NumberRange, extentZ: minecraftcommon.NumberRange): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    requestExtentsUpdate(extentX: minecraftcommon.NumberRange, extentZ: minecraftcommon.NumberRange): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    requestMove(center: minecraftserver.Vector3): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setBlockType(location: minecraftserver.Vector3, blockType: minecraftserver.BlockType | string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setBlockWaterlogged(location: minecraftserver.Vector3, isWaterlogged: boolean): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link minecraftserver.EntitySpawnError}
     *
     * {@link Error}
     *
     * {@link minecraftcommon.InvalidArgumentError}
     *
     * {@link minecraftserver.InvalidEntityError}
     */
    spawnEntity(
        identifier: minecraftserver.EntityType | string,
        location: minecraftserver.Vector3,
        rotation?: number,
    ): minecraftserver.Entity;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    waitUntilAvailable(): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    waitUntilBoundsAvailable(boundingBox: minecraftserver.BlockBoundingBox): Promise<void>;
}

export class ProjectRegionManager {
    private constructor();
    /**
     * @throws This property can throw when used.
     */
    readonly isProcessingChunks: boolean;
    getChunkProcessingState(): ProjectRegionManagerChunkProcessingState | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    pruneRegion(
        dimensionId: string,
        boundsList: ProjectRegionExtents[],
    ): Promise<ProjectRegionManagerChunkProcessingState>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    regenerateRegion(
        dimensionId: string,
        boundsList: ProjectRegionExtents[],
        areBoundsExcluded: boolean,
    ): Promise<ProjectRegionManagerChunkProcessingState>;
}

export class RealmsService {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    beginDownloadFromRealms(realmsWorldId: string, slotId: number, downloadAsProject: boolean): Promise<string>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    beginUploadToRealms(
        realmsWorldId: string,
        slotId: number,
        gameOptions: GameOptions,
        bakeLayouts?: boolean,
    ): Promise<RealmsWorldUploadResult>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    cancelUploadToRealms(): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    canUploadWorld(): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getRealmWorldlist(): Promise<EditorRealmsWorld[]>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getServiceStatus(): RealmsServiceStatus;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getSlots(worldId: string): Promise<EditorRealmsWorldSlot[]>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    isRealmsServiceAvailable(): EditorRealmsServiceAvailability;
}

// @ts-ignore
export class RelativeVolumeListBlockVolume extends minecraftserver.BlockVolumeBase {
    readonly isEmpty: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    origin?: minecraftserver.Vector3;
    readonly volumeCount: number;
    constructor(origin?: minecraftserver.Vector3);
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    add(
        toAdd: 
            | minecraftserver.Vector3[]
            | minecraftserver.BlockVolume
            | minecraftserver.BlockVolumeBase
            | RelativeVolumeListBlockVolume
            | minecraftserver.Vector3,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    clear(): void;
    clone(): RelativeVolumeListBlockVolume;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getVolumeList(): minecraftserver.BlockVolume[];
    hasAdjacent(location: minecraftserver.Vector3, normalizedOffset: minecraftserver.Vector3): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    moveTo(location: minecraftserver.Vector3): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    remove(
        toRemove: 
            | minecraftserver.Vector3[]
            | minecraftserver.BlockVolume
            | minecraftserver.BlockVolumeBase
            | RelativeVolumeListBlockVolume
            | minecraftserver.Vector3,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    set(
        toSet: 
            | minecraftserver.Vector3[]
            | minecraftserver.BlockVolume
            | minecraftserver.BlockVolumeBase
            | RelativeVolumeListBlockVolume
            | minecraftserver.Vector3,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    translate(offset: minecraftserver.Vector3): void;
}

export class SaveFileHandle {
    private constructor();
    readonly path: string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    write(contents: string): Promise<void>;
}

export class SelectionChangeAfterEventSignal {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    subscribe(callback: (arg0: SelectionEventAfterEvent) => void): (arg0: SelectionEventAfterEvent) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    unsubscribe(callback: (arg0: SelectionEventAfterEvent) => void): void;
}

export class SelectionContainerBase {
    private constructor();
}

// @ts-ignore
export class SelectionContainerEntity extends SelectionContainerBase {
    private constructor();
}

// @ts-ignore
export class SelectionContainerVolume extends SelectionContainerBase {
    private constructor();
    readonly isEmpty: boolean;
    readonly volumeCount: number;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    add(
        volume: 
            | minecraftserver.Vector3[]
            | minecraftserver.BlockVolume
            | minecraftserver.BlockVolumeBase
            | RelativeVolumeListBlockVolume
            | minecraftserver.Vector3,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    clear(): void;
    get(): RelativeVolumeListBlockVolume;
    /**
     * @throws This function can throw errors.
     */
    getBoundingBox(): minecraftserver.BlockBoundingBox;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    moveTo(location: minecraftserver.Vector3): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    remove(
        volume: 
            | minecraftserver.Vector3[]
            | minecraftserver.BlockVolume
            | minecraftserver.BlockVolumeBase
            | RelativeVolumeListBlockVolume
            | minecraftserver.Vector3,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    set(
        volume: 
            | minecraftserver.Vector3[]
            | minecraftserver.BlockVolume
            | minecraftserver.BlockVolumeBase
            | RelativeVolumeListBlockVolume
            | minecraftserver.Vector3,
    ): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    translate(offset: minecraftserver.Vector3): void;
}

export class SelectionContainerVolumeEvent {
    private constructor();
    readonly "type": SelectionVolumeEventType;
}

export class SelectionEventAfterEvent {
    private constructor();
    readonly volumeEventData?: SelectionContainerVolumeEvent;
}

export class SelectionManager {
    private constructor();
    readonly entity: SelectionContainerEntity;
    readonly volume: SelectionContainerVolume;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    deselectBlocks(blockIdentifier: string): Promise<number>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    generateManifest(): Promise<SelectionManifestData>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    getCurrentManifest(): SelectionManifestData | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    replaceBlocks(fromBlockIdentifier: string, toBlockIdentifier: string): Promise<number>;
}

export class SettingsManager {
    private constructor();
    readonly audio: AudioSettings;
    readonly graphics: GraphicsSettings;
    readonly speed: SpeedSettings;
    readonly theme: ThemeSettings;
}

// @ts-ignore
export class SimpleBlockPaletteItem extends IBlockPaletteItem {
    constructor(displayName?: string);
}

export class SimulationState {
    private constructor();
    isPaused(): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setPaused(isPaused: boolean): void;
}

export class SimulationStateAfterEvent {
    private constructor();
    readonly paused: boolean;
}

export class SimulationStateChangeAfterEventSignal {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    subscribe(callback: (arg0: SimulationStateAfterEvent) => void): (arg0: SimulationStateAfterEvent) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * This function can be called in early-execution mode.
     */
    unsubscribe(callback: (arg0: SimulationStateAfterEvent) => void): void;
}

export class SpeedSettings {
    private constructor();
    get(property: SpeedSettingsProperty): number | undefined;
    getAll(): Record<string, number>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    set(property: SpeedSettingsProperty, value: number): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setAll(properties: Record<string, number>): void;
}

export class StudioBridgeEditSession {
    private constructor();
    readonly id: string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    cancel(): Promise<void>;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    submit(): Promise<void>;
}

export class StudioBridgeEditSessionManager {
    private constructor();
    readonly sessionStarted: StudioBridgeEditSessionStartedEventSignal;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getSessionId(): string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    isSessionActive(): boolean;
}

export class StudioBridgeEditSessionStartedEventSignal {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    subscribe(callback: (arg0: StudioBridgeEditSession) => void): (arg0: StudioBridgeEditSession) => void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    unsubscribe(callback: (arg0: StudioBridgeEditSession) => void): void;
}

// @ts-ignore
export class StudioBridgeStructureEditSession extends StudioBridgeEditSession {
    private constructor();
}

export class TaskPromiseBase {
    private constructor();
    readonly cancelled: boolean;
    readonly progress: number;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    cancel(): void;
}

// @ts-ignore
export class TextAnnotationInstance extends AnnotationInstance {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    anchorOrientation: AnnotationAnchorOrientation;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    body: string;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    bodyTextColor: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    bodyTextSize: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    facing: AnnotationFacing;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    rotation?: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    showBody: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    showTitle: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    titleColor: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    titleTextSize: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    widthLimit: number;
}

export class ThemeSettings {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addNewTheme(id: string, name?: string, sourceThemeId?: string): void;
    canThemeBeModified(id: string): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    deleteTheme(id: string): void;
    getCurrentTheme(): string;
    getThemeColors(id: string): Record<string, minecraftserver.RGBA> | undefined;
    getThemeIdList(): string[];
    /**
     * @throws This function can throw errors.
     */
    getThemeName(id: string): string;
    resolveColorKey(key: ThemeSettingsColorKey): minecraftserver.RGBA;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setCurrentTheme(id: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setThemeName(id: string, name: string): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    updateThemeColor(id: string, key: ThemeSettingsColorKey, newColor: minecraftserver.RGBA): void;
}

export class TransactionEvent {
    private constructor();
    readonly error?: Error;
    readonly isUndo: boolean;
    readonly state: TransactionProcessState;
}

export class TransactionHandler {
    private constructor();
    readonly id: string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addUserDefinedOperationHandler(payloadClosure: (arg0: string) => void): UserDefinedTransactionOperationHandler;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addVolumeListOperationHandler(
        closure: (arg0: RelativeVolumeListBlockVolume[]) => void,
    ): VolumeListTransactionOperationHandler;
    isValid(): boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    unregister(): void;
}

export class TransactionManager {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createPendingTransaction(name: string): PendingTransaction;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    redo(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    redoSize(): number;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    registerTransactionHandler(onEvent?: (arg0: TransactionEvent) => void): TransactionHandler;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    undo(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    undoSize(): number;
}

export class TransactionOperationHandler {
    private constructor();
}

// @ts-ignore
export class UserDefinedTransactionOperationHandler extends TransactionOperationHandler {
    private constructor();
}

// @ts-ignore
export class VoidTaskPromise extends TaskPromiseBase {
    private constructor();
    readonly promise: Promise<void>;
}

// @ts-ignore
export class VolumeListTransactionOperationHandler extends TransactionOperationHandler {
    private constructor();
}

// @ts-ignore
export class VolumeTaskPromise extends TaskPromiseBase {
    private constructor();
    readonly promise: Promise<RelativeVolumeListBlockVolume>;
}

export class Widget {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    bindPositionToBlockCursor: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    collisionOffset: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    collisionRadius: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    collisionType: WidgetCollisionType;
    dimensionId?: string;
    /**
     * @throws This property can throw when used.
     *
     * {@link InvalidWidgetError}
     */
    readonly group: WidgetGroup;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    ignoreEditorModeVisibilityOverride: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    location: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    lockPositionToSurface: boolean;
    /**
     * @throws This property can throw when used.
     *
     * {@link InvalidWidgetError}
     */
    readonly selectable: boolean;
    selected: boolean;
    showBoundingBox: boolean;
    showCollisionRadius: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    snapToBlockLocation: boolean;
    visible: boolean;
    readonly widgetName: string;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addBoundingBox(
        componentName: string,
        size: minecraftserver.Vector3,
        options?: WidgetComponentBoundingBoxOptions,
    ): WidgetComponentBoundingBox;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addClipboardComponent(
        componentName: string,
        clipboardItem?: ClipboardItem | EditorStructure,
        options?: WidgetComponentClipboardOptions,
    ): WidgetComponentClipboard;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addEntityComponent(
        componentName: string,
        actorNameId: string,
        options?: WidgetComponentEntityOptions,
    ): WidgetComponentEntity;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addGizmoComponent(componentName: string, options?: WidgetComponentGizmoOptions): WidgetComponentGizmo;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addGridComponent(componentName: string, options?: WidgetComponentGridOptions): WidgetComponentGrid;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addGuideComponent(componentName: string, options?: WidgetComponentGuideOptions): WidgetComponentGuide;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addRenderPlaneComponent(
        componentName: string,
        options?: WidgetComponentRenderPlaneOptions,
    ): WidgetComponentRenderPlane;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addRenderPrimitiveComponent(
        componentName: string,
        primitiveType: 
            | WidgetComponentRenderPrimitiveTypeAxialSphere
            | WidgetComponentRenderPrimitiveTypeBox
            | WidgetComponentRenderPrimitiveTypeCone
            | WidgetComponentRenderPrimitiveTypeCuboid
            | WidgetComponentRenderPrimitiveTypeCylinder
            | WidgetComponentRenderPrimitiveTypeDisc
            | WidgetComponentRenderPrimitiveTypeEllipsoid
            | WidgetComponentRenderPrimitiveTypeLine
            | WidgetComponentRenderPrimitiveTypePyramid
            | WidgetComponentRenderPrimitiveTypeWireframeMesh,
        options?: WidgetComponentRenderPrimitiveOptions,
    ): WidgetComponentRenderPrimitive;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addSplineComponent(componentName: string, options?: WidgetComponentSplineOptions): WidgetComponentSpline;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addTextComponent(componentName: string, label: string, options?: WidgetComponentTextOptions): WidgetComponentText;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    addVolumeOutline(
        componentName: string,
        volume?: minecraftserver.BlockVolumeBase | RelativeVolumeListBlockVolume,
        options?: WidgetComponentVolumeOutlineOptions,
    ): WidgetComponentVolumeOutline;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    delete(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    deleteComponent(componentOrName: string | WidgetComponentBase): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getComponent(componentName: string): WidgetComponentBase;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetError}
     */
    getComponents(): WidgetComponentBase[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetError}
     */
    setStateChangeEvent(eventFunction?: (arg0: WidgetStateChangeEventData) => void): void;
}

export class WidgetComponentBase {
    private constructor();
    /**
     * @throws This property can throw when used.
     *
     * {@link InvalidWidgetComponentError}
     */
    readonly componentType: WidgetComponentType;
    /**
     * @throws This property can throw when used.
     *
     * {@link InvalidWidgetComponentError}
     */
    readonly location: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    lockToSurface: boolean;
    /**
     * @throws This property can throw when used.
     *
     * {@link InvalidWidgetComponentError}
     */
    readonly name: string;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    offset: minecraftserver.Vector3;
    readonly valid: boolean;
    visible: boolean;
    /**
     * @throws This property can throw when used.
     *
     * {@link InvalidWidgetComponentError}
     */
    readonly widget: Widget;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetComponentError}
     */
    delete(): void;
}

// @ts-ignore
export class WidgetComponentBoundingBox extends WidgetComponentBase {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    boundsOffset: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    enableResizeHandles: Axis;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    hullColor: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    mirror: minecraftserver.StructureMirrorAxis;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    normalizedOrigin: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    outlineColor: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    rotation: minecraftserver.StructureRotation;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    showWorldIntersections: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    size: minecraftserver.Vector3;
    /**
     * @throws This property can throw when used.
     *
     * {@link InvalidWidgetComponentError}
     */
    readonly transformedWorldVolume: minecraftserver.BlockVolume;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    visibleHull: boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetComponentError}
     */
    deactivateHandles(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetComponentError}
     */
    setStateChangeEvent(eventFunction?: (arg0: WidgetComponentBoundingBoxStateChangeEventParameters) => void): void;
}

export class WidgetComponentBoundingBoxStateChangeEventParameters {
    private constructor();
    readonly boundsOffset?: minecraftserver.Vector3;
    readonly boundsSize?: minecraftserver.Vector3;
    readonly component: WidgetComponentBoundingBox;
    readonly eventType: WidgetGizmoEventType;
    readonly widget: Widget;
}

// @ts-ignore
export class WidgetComponentClipboard extends WidgetComponentBase {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    clipboardOffset: minecraftserver.Vector3;
    highlightHullColor: minecraftserver.RGBA;
    highlightOutlineColor: minecraftserver.RGBA;
    hullColor: minecraftserver.RGBA;
    mirror: minecraftserver.StructureMirrorAxis;
    normalizedOrigin: minecraftserver.Vector3;
    outlineColor: minecraftserver.RGBA;
    rotation: minecraftserver.StructureRotation;
    showOutline: boolean;
}

// @ts-ignore
export class WidgetComponentEntity extends WidgetComponentBase {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    clickable: boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetComponentError}
     */
    playAnimation(animationName: string): void;
}

// @ts-ignore
export class WidgetComponentGizmo extends WidgetComponentBase {
    private constructor();
    activated: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    enabledAxes: Axis;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    normalizedOffsetOverride?: minecraftserver.Vector3;
    /**
     * @throws This property can throw when used.
     */
    readonly rotation: WidgetGizmoRotation;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    scaleMode: WidgetGizmoScaleMode;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    screenScale: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    worldScale: number;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetComponentError}
     */
    setStateChangeEvent(eventFunction?: (arg0: WidgetComponentGizmoStateChangeEventParameters) => void): void;
}

export class WidgetComponentGizmoStateChangeEventParameters {
    private constructor();
    readonly component: WidgetComponentGizmo;
    readonly eventType?: WidgetGizmoEventType;
    readonly widget: Widget;
}

// @ts-ignore
export class WidgetComponentGrid extends WidgetComponentBase {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    gridColor: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    gridCount: minecraftserver.Vector2;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    gridSize: minecraftserver.Vector2;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    plane: Plane;
}

// @ts-ignore
export class WidgetComponentGuide extends WidgetComponentBase {
    private constructor();
}

// @ts-ignore
export class WidgetComponentRenderPlane extends WidgetComponentBase {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    fillColor: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    gridResolution: RenderPlaneGridResolution;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    maxSizeChunks: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    normal: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    outlineColor: minecraftserver.RGBA;
}

// @ts-ignore
export class WidgetComponentRenderPrimitive extends WidgetComponentBase {
    private constructor();
    /**
     * @throws This property can throw when used.
     *
     * {@link InvalidWidgetComponentError}
     *
     * {@link InvalidWidgetError}
     */
    readonly primitiveType: PrimitiveType;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetComponentError}
     *
     * {@link InvalidWidgetError}
     */
    setPrimitive(
        primitive: 
            | WidgetComponentRenderPrimitiveTypeAxialSphere
            | WidgetComponentRenderPrimitiveTypeBox
            | WidgetComponentRenderPrimitiveTypeCone
            | WidgetComponentRenderPrimitiveTypeCuboid
            | WidgetComponentRenderPrimitiveTypeCylinder
            | WidgetComponentRenderPrimitiveTypeDisc
            | WidgetComponentRenderPrimitiveTypeEllipsoid
            | WidgetComponentRenderPrimitiveTypeLine
            | WidgetComponentRenderPrimitiveTypePyramid
            | WidgetComponentRenderPrimitiveTypeWireframeMesh,
    ): void;
}

// @ts-ignore
export class WidgetComponentRenderPrimitiveTypeAxialSphere extends WidgetComponentRenderPrimitiveTypeBase {
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    center: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    color?: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    radius: number;
    constructor(center: minecraftserver.Vector3, radius: number, color?: minecraftserver.RGBA);
}

export class WidgetComponentRenderPrimitiveTypeBase {
    private constructor();
    readonly primitiveType: PrimitiveType;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    renderPriority: number;
}

// @ts-ignore
export class WidgetComponentRenderPrimitiveTypeBox extends WidgetComponentRenderPrimitiveTypeBase {
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    center: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    color: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    size?: minecraftserver.Vector3;
    constructor(center: minecraftserver.Vector3, color: minecraftserver.RGBA, size?: minecraftserver.Vector3);
}

// @ts-ignore
export class WidgetComponentRenderPrimitiveTypeCone extends WidgetComponentRenderPrimitiveTypeBase {
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    alpha?: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    center: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    color: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    height: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    numSegments?: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    radiusX: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    radiusZ: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    rotation?: minecraftserver.Vector3;
    constructor(
        center: minecraftserver.Vector3,
        radiusX: number,
        radiusZ: number,
        height: number,
        color: minecraftserver.RGBA,
        numSegments?: number,
        rotation?: minecraftserver.Vector3,
        alpha?: number,
    );
}

// @ts-ignore
export class WidgetComponentRenderPrimitiveTypeCuboid extends WidgetComponentRenderPrimitiveTypeBase {
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    alpha?: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    center: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    color: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    lengthX: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    lengthY: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    lengthZ: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    rotation?: minecraftserver.Vector3;
    constructor(
        center: minecraftserver.Vector3,
        lengthX: number,
        lengthY: number,
        lengthZ: number,
        color: minecraftserver.RGBA,
        rotation?: minecraftserver.Vector3,
        alpha?: number,
    );
}

// @ts-ignore
export class WidgetComponentRenderPrimitiveTypeCylinder extends WidgetComponentRenderPrimitiveTypeBase {
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    alpha?: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    center: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    color: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    height: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    radiusX: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    radiusZ: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    rotation?: minecraftserver.Vector3;
    constructor(
        center: minecraftserver.Vector3,
        radiusX: number,
        radiusZ: number,
        height: number,
        color: minecraftserver.RGBA,
        rotation?: minecraftserver.Vector3,
        alpha?: number,
    );
}

// @ts-ignore
export class WidgetComponentRenderPrimitiveTypeDisc extends WidgetComponentRenderPrimitiveTypeBase {
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    center: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    color: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    radius: number;
    constructor(center: minecraftserver.Vector3, radius: number, color: minecraftserver.RGBA);
}

// @ts-ignore
export class WidgetComponentRenderPrimitiveTypeEllipsoid extends WidgetComponentRenderPrimitiveTypeBase {
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    alpha?: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    center: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    color: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    radii: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    rotation?: minecraftserver.Vector3;
    constructor(
        center: minecraftserver.Vector3,
        radii: minecraftserver.Vector3,
        color: minecraftserver.RGBA,
        rotation?: minecraftserver.Vector3,
        alpha?: number,
    );
}

// @ts-ignore
export class WidgetComponentRenderPrimitiveTypeLine extends WidgetComponentRenderPrimitiveTypeBase {
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    color: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    end: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    start: minecraftserver.Vector3;
    constructor(start: minecraftserver.Vector3, end: minecraftserver.Vector3, color: minecraftserver.RGBA);
}

// @ts-ignore
export class WidgetComponentRenderPrimitiveTypePyramid extends WidgetComponentRenderPrimitiveTypeBase {
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    alpha?: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    center: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    color: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    height: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    rotation?: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    widthX: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    widthZ?: number;
    constructor(
        center: minecraftserver.Vector3,
        widthX: number,
        height: number,
        color: minecraftserver.RGBA,
        widthZ?: number,
        rotation?: minecraftserver.Vector3,
        alpha?: number,
    );
}

// @ts-ignore
export class WidgetComponentRenderPrimitiveTypeWireframeMesh extends WidgetComponentRenderPrimitiveTypeBase {
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    alpha?: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    center: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    color: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    meshId: string;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    rotation?: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    scale?: minecraftserver.Vector3;
    constructor(
        center: minecraftserver.Vector3,
        meshId: string,
        color: minecraftserver.RGBA,
        options?: WireframeMeshOptions,
    );
}

// @ts-ignore
export class WidgetComponentSpline extends WidgetComponentBase {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    splineType: SplineType;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link Error}
     *
     * {@link InvalidWidgetComponentError}
     *
     * {@link InvalidWidgetError}
     */
    getControlPoints(): Widget[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    getInterpolatedPoints(maxPointsPerControlSegment?: number): minecraftserver.Vector3[];
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetComponentError}
     *
     * {@link InvalidWidgetError}
     */
    setControlPoints(widgetList: Widget[]): void;
}

// @ts-ignore
export class WidgetComponentText extends WidgetComponentBase {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    color: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    label: string;
}

// @ts-ignore
export class WidgetComponentVolumeOutline extends WidgetComponentBase {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    highlightHullColor: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    highlightOutlineColor: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    hullColor: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    mirror: minecraftserver.StructureMirrorAxis;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    normalizedOrigin: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    outlineColor: minecraftserver.RGBA;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    rotation: minecraftserver.StructureRotation;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    showHighlightOutline: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    showOutline: boolean;
    /**
     * @throws This property can throw when used.
     *
     * {@link InvalidWidgetComponentError}
     */
    readonly transformedWorldVolume: minecraftserver.BlockVolume;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    volumeOffset: minecraftserver.Vector3;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetComponentError}
     */
    getVolume(): RelativeVolumeListBlockVolume | undefined;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetComponentError}
     */
    setVolume(
        volumeToSet?: 
            | minecraftserver.Vector3[]
            | minecraftserver.BlockVolume
            | minecraftserver.BlockVolumeBase
            | RelativeVolumeListBlockVolume
            | minecraftserver.Vector3,
    ): void;
}

export class WidgetGizmoRotation {
    private constructor();
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    preferredRingRadius: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    rotationAxes: Axis;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    rotationOriginOffset: minecraftserver.Vector3;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    visualStepDegrees: number;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    setStateChangeEvent(eventFunction?: (arg0: WidgetGizmoRotationEvent) => void): void;
}

export class WidgetGizmoRotationEvent {
    private constructor();
    readonly axis: Axis;
    readonly component: WidgetComponentGizmo;
    readonly deltaDegrees: number;
    readonly eventType: WidgetGizmoRotationEventType;
    readonly totalDegrees: number;
    readonly widget: Widget;
}

export class WidgetGroup {
    private constructor();
    /**
     * @throws This property can throw when used.
     *
     * {@link InvalidWidgetGroupError}
     */
    readonly selectedWidgetCount: number;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    visible: boolean;
    /**
     * @remarks This property can't be edited in restricted-execution mode.
     */
    visibleBounds: boolean;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createWidget(location: minecraftserver.Vector3, options?: WidgetCreateOptions): Widget;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     */
    delete(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    deleteWidget(widgetToDelete: Widget): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetGroupError}
     */
    deselectAllWidgets(): void;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     *
     * {@link InvalidWidgetGroupError}
     */
    selectAllWidgets(): void;
}

export class WidgetManager {
    private constructor();
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    createGroup(options?: WidgetGroupCreateOptions): WidgetGroup;
    /**
     * @remarks This function can't be called in restricted-execution mode.
     *
     * @throws This function can throw errors.
     */
    deleteGroup(groupToDelete: WidgetGroup): void;
}

export class WidgetMouseButtonEventData {
    private constructor();
    readonly action: WidgetMouseButtonActionType;
    readonly altPressed: boolean;
    readonly controlPressed: boolean;
    readonly shiftPressed: boolean;
}

export class WidgetStateChangeEventData {
    private constructor();
    readonly group: WidgetGroup;
    readonly location?: minecraftserver.Vector3;
    readonly mouseEvent?: WidgetMouseButtonEventData;
    readonly selected?: boolean;
    readonly visible?: boolean;
    readonly widget: Widget;
}

export interface AnnotationSettings {
    name?: string;
    tags?: string[];
    visible?: boolean;
}

export interface BindingCategoryInfo {
    label: string;
    order: number;
}

export interface BiomeFillOptions {
    biomeFilter?: minecraftserver.BiomeFilter;
    includeContainedPositions?: boolean;
    includePositionsAbove?: boolean;
    includePositionsBelow?: boolean;
}

export interface BlockMaskList {
    blockList: (minecraftserver.BlockPermutation | minecraftserver.BlockType | string)[];
    maskType: BlockMaskListType;
}

export interface BlockUtilityManifest {
    entries: BlockUtilityManifestEntry[];
    totalBlocks: number;
}

export interface BlockUtilityManifestEntry {
    blockIdentifier: string;
    count: number;
}

export interface ClipboardReadOptions {
    includeBlocks?: boolean;
    includeEntities?: boolean;
}

export interface ClipboardWriteOptions {
    excludeAirBlocks?: boolean;
    includeBlocks?: boolean;
    includeEntities?: boolean;
    integrity?: number;
    integritySeed?: string;
    mirror?: minecraftserver.StructureMirrorAxis;
    normalizedOrigin?: minecraftserver.Vector3;
    offset?: minecraftserver.Vector3;
    rotation?: minecraftserver.StructureRotation;
    waterlogged?: boolean;
}

// @ts-ignore
export interface CommentEntityAnnotationSettings extends AnnotationSettings {
    anchorOrientation?: AnnotationAnchorOrientation;
    body?: string;
    bodyTextColor?: minecraftserver.RGBA;
    bodyTextSize?: number;
    facing?: AnnotationFacing;
    rotation?: minecraftserver.Vector3;
    showBody?: boolean;
    showTitle?: boolean;
    titleColor?: minecraftserver.RGBA;
    titleTextSize?: number;
    widthLimit?: number;
}

export interface ContiguousSelectionProperties {
    checkForAdjacentFace?: boolean;
    contiguousSelectionBlockList?: string[];
    contiguousSelectionType?: ContiguousSelectionType;
    fullSelectionToleranceLevel?: number;
    isFace?: boolean;
    selectionDirection?: number;
    size?: number;
    startingLocation?: minecraftserver.Vector3;
}

export interface CursorPosition {
    FaceDirection: number;
    Position: minecraftserver.Vector3;
}

export interface CursorProperties {
    controlMode?: CursorControlMode;
    directionAxisLock?: DirectionAxisLock;
    fillColor?: minecraftserver.RGBA;
    fixedModeDistance?: number;
    offset?: minecraftserver.Vector3;
    outlineColor?: minecraftserver.RGBA;
    precisionMode?: CursorPrecisionMode;
    projectThroughLiquid?: boolean;
    targetMode?: CursorTargetMode;
    visible?: boolean;
}

export interface CursorRay {
    end: minecraftserver.Vector3;
    hit: boolean;
    start: minecraftserver.Vector3;
}

export interface CustomBiomeConfig {
    name: string;
    replacements: CustomBiomeReplacementConfig[];
    visualizationColor: minecraftserver.RGB;
}

export interface CustomBiomeReplacementConfig {
    amount: number;
    biomeType?: minecraftserver.BiomeType;
    frequency: number;
}

export interface CustomBiomeSourceConfig {
    seed?: number;
    userDefinedBiomes: CustomBiomeConfig[];
}

export interface DataTransferCollectionNameData {
    nameStringId: string;
    uniqueId: string;
}

export interface DataTransferRequestDataOptions {
    identifier?: string;
    useSnapshot?: boolean;
}

export interface DataTransferSendDataOptions {
    identifier?: string;
    lockToBiome?: boolean;
}

// @ts-ignore
export interface DrawingAnnotationCreateSettings extends AnnotationSettings {
    notes?: string;
}

export interface DrawingAnnotationLineSegment {
    color: minecraftserver.RGBA;
    lineWeight: number;
    points: minecraftserver.Vector3[];
}

export interface DrawingAnnotationLineSegmentSettings {
    color: minecraftserver.RGBA;
    lineWeight: number;
}

export interface DrawingAnnotationSegmentSettings {
    color: minecraftserver.RGBA;
    lineWeight: number;
}

// @ts-ignore
export interface DrawingAnnotationSettings extends AnnotationSettings {
    lineSegments: DrawingAnnotationLineSegment[];
    notes?: string;
}

export interface EditorJigsawSection {
    bounds: minecraftserver.BlockBoundingBox;
    offset: minecraftserver.Vector3;
    rotation: minecraftserver.StructureRotation;
    structureId: string;
}

export interface EditorRealmsWorld {
    id: string;
    isPro: boolean;
    name: string;
}

export interface EditorRealmsWorldSlot {
    id: number;
    name: string;
}

export interface EditorRegistryFile {
    fileJson: string;
    fileName: string;
}

export interface EditorStructureCreateOptions {
    dimension?: minecraftserver.Dimension;
    includeBlocks?: boolean;
    includeEntities?: boolean;
}

export interface EditorStructureSearchOptions {
    displayName?: string;
    id?: string;
    sources?: StructureSource[];
    structureName?: string;
    structureNamespace?: string;
    tags?: string[];
}

export interface ExportProgress {
    completed: number;
    progress: number;
    secondsRemaining?: number;
    step: ExportProgressStep;
    total: number;
}

export interface ExtensionOptionalParameters {
    description?: string;
    notes?: string;
    toolGroupId?: string;
}

export interface ExtrudeInteractiveToolOptions {
    criteria: BlockUtilityFloodMatchCriteria;
    customBlockList: string[];
    faceSize: number;
    isShrink: boolean;
    layerCount: number;
    tolerance: number;
}

export interface FileSelectorOptions {
    defaultFileName?: string;
    extensions: string[];
    maxFileSize: number;
    title?: string;
}

export interface FloodInteractiveToolOptions {
    allowTruncatedResult: boolean;
    applyLava: boolean;
    cliffDetection?: boolean;
    cliffDetectionDepth?: number;
    currentLevel: number;
    selectionVolume?: minecraftserver.BlockVolumeBase;
}

export interface GameOptions {
    bedsWork?: boolean;
    bonusChest?: boolean;
    cheats?: boolean;
    commandBlockEnabled?: boolean;
    commandBlockOutput?: boolean;
    daylightCycle?: DaylightCycle;
    difficulty?: minecraftserver.Difficulty;
    dimensionId?: string;
    disableWeather?: boolean;
    drowningDamage?: boolean;
    educationEdition?: boolean;
    entitiesDropLoot?: boolean;
    exportType?: ProjectExportType;
    fallDamage?: boolean;
    fireDamage?: boolean;
    fireSpreads?: boolean;
    freezeDamage?: boolean;
    friendlyFire?: boolean;
    functionCommandLimit?: number;
    gameMode?: minecraftserver.GameMode;
    hardcore?: boolean;
    immediateRespawn?: boolean;
    insomnia?: boolean;
    keepAnnotations?: boolean;
    keepInventory?: boolean;
    keepPlayerData?: boolean;
    lanVisibility?: boolean;
    limitedCrafting?: boolean;
    maxCommandChainLength?: number;
    mobGriefing?: boolean;
    mobLoot?: boolean;
    mobSpawning?: boolean;
    multiplayerGame?: boolean;
    naturalRegeneration?: boolean;
    playerAccess?: GamePublishSetting;
    playerPermissions?: minecraftserver.PlayerPermissionLevel;
    playerWaypoints?: minecraftserver.PlayerWaypointsMode;
    randomTickSpeed?: number;
    recipeUnlocking?: boolean;
    respawnBlocksExplode?: boolean;
    respawnRadius?: number;
    sendCommandFeedback?: boolean;
    showBorderEffect?: boolean;
    showCoordinates?: boolean;
    showDaysPlayed?: boolean;
    showDeathMessage?: boolean;
    showItemTags?: boolean;
    simulationDistance?: number;
    sleepSkipPercent?: number;
    spawnPosition?: minecraftserver.Vector3;
    startingMap?: boolean;
    tileDrops?: boolean;
    timeOfDay?: number;
    tntExplodes?: boolean;
    weather?: number;
    worldName?: string;
}

export interface GuidePlane {
    fillColor: minecraftserver.RGBA;
    normal: minecraftserver.Vector3;
    origin: minecraftserver.Vector3;
    outlineColor: minecraftserver.RGBA;
    planeId: string;
    visible: boolean;
}

export interface InputBindingInfo {
    actionId?: string;
    bindingCategory?: string;
    bindingPriority?: number;
    canRebind: boolean;
    label?: string;
    tooltip?: string;
}

export interface JigsawBlockData {
    finalBlock: string;
    jointType: JigsawJointType;
    jointTypeVisible: boolean;
    name: string;
    placementPriority: number;
    selectionPriority: number;
    target: string;
    targetPool: string;
}

export interface LocalizationEntry {
    id: string;
    props?: string[];
}

export interface LogProperties {
    alert?: boolean;
    channelMask?: LogChannel;
    player?: minecraftserver.Player;
    subMessage?: LocalizationEntry | string;
    tags?: string[];
}

export interface MeshColorEntry {
    color: minecraftserver.RGBA;
    id: string;
    suggestedBlockType: string;
    weight: number;
}

export interface MeshColorSource {
    colors: MeshColorEntry[];
    displayName: string;
    id: string;
    kind: MeshColorSourceKind;
}

export interface MeshInfo {
    colorSources: MeshColorSource[];
    id: string;
    length: number;
    maxBounds: minecraftserver.Vector3;
    minBounds: minecraftserver.Vector3;
    name: string;
    triangleCount: number;
}

export interface MeshLoadOptions {
    maxTriangleCount?: number;
}

export interface MeshPlacementBlockMapping {
    blockType: string;
    colorEntryId: string;
}

export interface MeshPlacementOptions {
    blockType: string;
    colorBlockMappings?: MeshPlacementBlockMapping[];
    location: minecraftserver.Vector3;
    requestId?: string;
    rotation: minecraftserver.Vector3;
    rotationPivot?: minecraftserver.Vector3;
    scaleFactor: number;
}

export interface MeshPlacementResult {
    blockCount: number;
    errorMessage: string;
    requestId: string;
}

export interface MinimapCreateOptions {
    dataId?: string;
    freeCenter?: minecraftserver.VectorXZ;
    trackingMode?: MinimapTrackingMode;
    yLevel?: number;
}

export interface MinimapMarkerData {
    clickable: boolean;
    color: minecraftserver.RGBA;
    label: string;
    position: minecraftserver.Vector3;
    rotation: number;
    tooltip: string;
}

export interface PersistenceGroupCreationOptions {
    groupType?: PersistenceGroupType;
    scope: PersistenceScope;
    version?: number;
}

export interface PersistenceQueryGroupOptions {
    namespace?: string;
    namespacedName?: string;
    scope?: PersistenceScope;
    version?: number;
}

export interface PrefabBakeProgress {
    activity: PrefabBakeActivity;
    completed: number;
    progress: number;
    secondsRemaining?: number;
    total: number;
}

export interface PrefabBakeResult {
    baked: number;
    failed: number;
    skipped: number;
    total: number;
}

export interface PrefabInstanceInteractionEventClicked {
    altPressed: boolean;
    ctrlPressed: boolean;
    shiftPressed: boolean;
}

export interface PrefabInstanceInteractionEventMoved {
    location: minecraftserver.Vector3;
}

export interface PrefabInstanceInteractionEventMoveRejected {
    attemptedLocation: minecraftserver.Vector3;
    authoritativeLocation: minecraftserver.Vector3;
    conflictingInstanceIds: string[];
}

export interface PrefabPlacementValidation {
    bounds: PrefabTemplateInstanceBounds;
    conflictingInstanceIds: string[];
    valid: boolean;
}

export interface PrefabServiceCreateTemplateOptions {
    description?: string;
    displayName?: string;
    notes?: string;
    tags?: string[];
}

export interface PrefabTemplateAddStructureOptions {
    mirror?: minecraftserver.StructureMirrorAxis;
    offset?: minecraftserver.Vector3;
    rotation?: minecraftserver.StructureRotation;
}

export interface PrefabTemplateCreateInstanceOptions {
    mirror?: minecraftserver.StructureMirrorAxis;
    rotation?: minecraftserver.StructureRotation;
}

export interface PrefabTemplateInstanceBounds {
    max: minecraftserver.Vector3;
    min: minecraftserver.Vector3;
}

export interface PrefabTemplateInstanceLocation {
    instance: PrefabTemplateInstance;
    location: minecraftserver.Vector3;
}

export interface PrefabTemplateMetadata {
    creationTime: number;
    description: string;
    displayName: string;
    instanceReferenceCount: number;
    modifiedTime: number;
    name: string;
    notes: string;
    readOnly: boolean;
    source: PrefabSource;
    structureReferenceCount: number;
    tags: string[];
    templateId: string;
}

export interface ProjectExportOptions {
    alwaysDay?: boolean;
    difficulty?: minecraftserver.Difficulty;
    disableWeather?: boolean;
    exportName?: string;
    exportType: ProjectExportType;
    gameMode?: minecraftserver.GameMode;
    initialTimOfDay?: number;
}

export interface ProjectRegionExtents {
    x: minecraftcommon.NumberRange;
    z: minecraftcommon.NumberRange;
}

export interface ProjectRegionGlobalMetrics {
    availableChunkCount: number;
    availableUniqueChunkCount: number;
    chunkCount: number;
    loadedAvailableChunkCount: number;
    loadedChunkCount: number;
    loadedRegionCount: number;
    playerMetrics: ProjectRegionPlayerMetrics[];
    regionCount: number;
    tickingAvailableChunkCount: number;
    tickingChunkCount: number;
    tickingRegionCount: number;
    uniqueChunkCount: number;
}

export interface ProjectRegionManagerChunkProcessingState {
    chunksProcessed: number;
    isCompleted: boolean;
}

export interface ProjectRegionOptions {
    availabilityMode?: ProjectRegionAvailabilityMode;
    extentX: minecraftcommon.NumberRange;
    extentZ: minecraftcommon.NumberRange;
}

export interface ProjectRegionPlayerMetrics {
    availableChunkCount: number;
    availableUniqueChunkCount: number;
    chunkCount: number;
    loadedAvailableChunkCount: number;
    loadedChunkCount: number;
    loadedRegionCount: number;
    playerId: string;
    playerName: string;
    regionCount: number;
    tickingAvailableChunkCount: number;
    tickingChunkCount: number;
    tickingRegionCount: number;
    uniqueChunkCount: number;
}

export interface QuickExtrudeProperties {
    checkForAdjacentFace?: boolean;
    contiguousSelectionBlockList?: string[];
    contiguousSelectionType?: ContiguousSelectionType;
    isShrink?: boolean;
    layerCount?: number;
    selectionDirection?: number;
    size?: number;
    startingLocation?: minecraftserver.Vector3;
}

export interface SelectionManifestData {
    entries: SelectionManifestEntry[];
    generationId: number;
    inProgress: boolean;
    processedBlocks: number;
    progress: number;
    totalBlocks: number;
}

export interface SelectionManifestEntry {
    blockIdentifier: string;
    count: number;
}

export interface SmartFillInteractiveToolOptions {
    limitToSelection: boolean;
    onlyFillExposedSurface: boolean;
    radius: number;
}

// @ts-ignore
export interface TextAnnotationSettings extends AnnotationSettings {
    anchorOrientation?: AnnotationAnchorOrientation;
    body?: string;
    bodyTextColor?: minecraftserver.RGBA;
    bodyTextSize?: number;
    facing?: AnnotationFacing;
    rotation?: minecraftserver.Vector3;
    showBody?: boolean;
    showTitle?: boolean;
    titleColor?: minecraftserver.RGBA;
    titleTextSize?: number;
    widthLimit?: number;
}

export interface ValidateInstancePlacementOptions {
    excludedInstanceId?: string;
    options?: PrefabTemplateCreateInstanceOptions;
}

export interface ValidatePlacedInstanceBoundsOptions {
    options?: PrefabTemplateCreateInstanceOptions;
}

export interface WeightedBlock {
    block: minecraftserver.BlockType;
    weight: number;
}

export interface WidgetComponentBaseOptions {
    lockToSurface?: boolean;
    offset?: minecraftserver.Vector3;
    visible?: boolean;
}

export interface WidgetComponentBoundingBoxLimit {
    max: minecraftserver.Vector3;
    maxBlockVolume?: number;
    min: minecraftserver.Vector3;
}

// @ts-ignore
export interface WidgetComponentBoundingBoxOptions extends WidgetComponentBaseOptions {
    boundsOffset?: minecraftserver.Vector3;
    enableResizeHandles?: Axis;
    hullColor?: minecraftserver.RGBA;
    limit?: WidgetComponentBoundingBoxLimit;
    mirror?: minecraftserver.StructureMirrorAxis;
    normalizedOrigin?: minecraftserver.Vector3;
    outlineColor?: minecraftserver.RGBA;
    rotation?: minecraftserver.StructureRotation;
    scaleMode?: WidgetGizmoScaleMode;
    showWorldIntersections?: boolean;
    stateChangeEvent?: (arg0: WidgetComponentBoundingBoxStateChangeEventParameters) => void;
    visibleHull?: boolean;
}

// @ts-ignore
export interface WidgetComponentClipboardOptions extends WidgetComponentBaseOptions {
    clipboardOffset?: minecraftserver.Vector3;
    highlightHullColor?: minecraftserver.RGBA;
    highlightOutlineColor?: minecraftserver.RGBA;
    hullColor?: minecraftserver.RGBA;
    mirror?: minecraftserver.StructureMirrorAxis;
    normalizedOrigin?: minecraftserver.Vector3;
    outlineColor?: minecraftserver.RGBA;
    rotation?: minecraftserver.StructureRotation;
    showOutline?: boolean;
}

// @ts-ignore
export interface WidgetComponentEntityOptions extends WidgetComponentBaseOptions {
    deselectedAnimation?: string;
    isClickable?: boolean;
    selectedAnimation?: string;
}

// @ts-ignore
export interface WidgetComponentGizmoOptions extends WidgetComponentBaseOptions {
    axes?: Axis;
    constrainToBlockCenters?: boolean;
    enablePlanes?: boolean;
    normalizedAutoOffset?: minecraftserver.Vector3;
    rotationAxes?: Axis;
    scaleMode?: WidgetGizmoScaleMode;
    stateChangeEvent?: (arg0: WidgetComponentGizmoStateChangeEventParameters) => void;
}

// @ts-ignore
export interface WidgetComponentGridOptions extends WidgetComponentBaseOptions {
    color?: minecraftserver.RGBA;
    gridCount?: minecraftserver.Vector2;
    gridSize?: minecraftserver.Vector2;
    plane?: Plane;
}

// @ts-ignore
export interface WidgetComponentGuideOptions extends WidgetComponentBaseOptions {
    blockFilter?: WidgetGuideSensorBlockFilter;
    directions?: WidgetGuideSensorDirection;
}

// @ts-ignore
export interface WidgetComponentRenderPlaneOptions extends WidgetComponentBaseOptions {
    fillColor?: minecraftserver.RGBA;
    gridResolution?: RenderPlaneGridResolution;
    maxSizeChunks?: number;
    normal?: minecraftserver.Vector3;
    outlineColor?: minecraftserver.RGBA;
}

// @ts-ignore
export interface WidgetComponentRenderPrimitiveOptions extends WidgetComponentBaseOptions {}

// @ts-ignore
export interface WidgetComponentSplineOptions extends WidgetComponentBaseOptions {
    controlPoints: Widget[];
    splineType?: SplineType;
}

// @ts-ignore
export interface WidgetComponentTextOptions extends WidgetComponentBaseOptions {
    color?: minecraftserver.RGBA;
}

// @ts-ignore
export interface WidgetComponentVolumeOutlineOptions extends WidgetComponentBaseOptions {
    highlightHullColor?: minecraftserver.RGBA;
    highlightOutlineColor?: minecraftserver.RGBA;
    hullColor?: minecraftserver.RGBA;
    mirror?: minecraftserver.StructureMirrorAxis;
    normalizedOrigin?: minecraftserver.Vector3;
    outlineColor?: minecraftserver.RGBA;
    rotation?: minecraftserver.StructureRotation;
    showHighlightOutline?: boolean;
    showOutline?: boolean;
    volumeOffset?: minecraftserver.Vector3;
}

export interface WidgetCreateOptions {
    bindPositionToBlockCursor?: boolean;
    collisionOffset?: minecraftserver.Vector3;
    collisionRadius?: number;
    collisionType?: WidgetCollisionType;
    dimensionId?: string;
    ignoreEditorModeVisibilityOverride?: boolean;
    lockToSurface?: boolean;
    selectable?: boolean;
    snapToBlockLocation?: boolean;
    stateChangeEvent?: (arg0: WidgetStateChangeEventData) => void;
    visible?: boolean;
    widgetName?: string;
    worldBoundsMax?: minecraftserver.Vector3;
    worldBoundsMin?: minecraftserver.Vector3;
}

export interface WidgetGroupCreateOptions {
    groupSelectionMode?: WidgetGroupSelectionMode;
    showBounds?: boolean;
    visible?: boolean;
}

export interface WireframeMeshOptions {
    alpha?: number;
    rotation?: minecraftserver.Vector3;
    scale?: minecraftserver.Vector3;
}

// @ts-ignore
export class InvalidWidgetComponentError extends Error {
    private constructor();
}

// @ts-ignore
export class InvalidWidgetError extends Error {
    private constructor();
}

// @ts-ignore
export class InvalidWidgetGroupError extends Error {
    private constructor();
}

// @ts-ignore
export class PrefabErrorInvalidInstance extends Error {
    private constructor();
}

// @ts-ignore
export class PrefabErrorInvalidName extends Error {
    private constructor();
}

// @ts-ignore
export class PrefabErrorInvalidStructure extends Error {
    private constructor();
}

// @ts-ignore
export class PrefabErrorInvalidTemplate extends Error {
    private constructor();
}

// @ts-ignore
export class PrefabErrorInvalidTemplateStructure extends Error {
    private constructor();
}

// @ts-ignore
export class PrefabErrorStringInvalidLength extends Error {
    private constructor();
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly length: number;
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly maxLength: number;
    /**
     * @remarks This property can be read in early-execution mode.
     */
    readonly string: string;
}

// @ts-ignore
export class PrefabErrorValueOutOfBounds extends Error {
    private constructor();
}

// @ts-ignore
export class PrefabServiceError extends Error {
    private constructor();
}

// @ts-ignore
export class PrefabTemplateExists extends Error {
    private constructor();
}

// @ts-ignore
export class PrefabTemplateNotFound extends Error {
    private constructor();
}

// @ts-ignore
export class TaskCancelledError extends Error {
    private constructor();
}

// @ts-ignore
export class TransactionManagerNoChangesError extends Error {
    private constructor();
}

export const isInternal = true;

export const editor: MinecraftEditor;
export const editorInternal: MinecraftEditorInternal;
