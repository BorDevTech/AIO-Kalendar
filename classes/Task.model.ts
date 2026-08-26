type TTask = {
  id: string;
  parentTask: Task | null;
  title: string | "Untitled Task";
  description: string | "No description provided";
  priority: 1 | 2 | 3 | 4 | 5;
  createdAt: Date;
  updatedAt: Date;
  assignedTo: string | "Unassigned";
  createdBy: string | "Unknown";
  status: "Pending" | "In Progress" | "On Hold" | "Completed" | "Cancelled";
  tags: string[];
  subtasks: Task[];
  comments: string[];
  attachments: string[];
  startDate: Date | null;
  dueDate: Date | null;
  endDate: Date | null;
  location: string | "No location specified";
  completed: boolean;
};

type TBasicTask = Pick<
  TTask,
  | "parentTask"
  | "title"
  | "description"
  | "priority"
  | "status"
  | "startDate"
  | "dueDate"
  | "location"
>;
type TAdvancedTask = TBasicTask &
  // Required properties for advanced tasks
  Partial<
    Pick<TTask, "assignedTo" | "tags" | "subtasks" | "attachments" | "comments">
  > &
  (
    | Pick<TTask, "assignedTo">
    | Pick<TTask, "tags">
    | Pick<TTask, "subtasks">
    | Pick<TTask, "attachments">
    | Pick<TTask, "comments">
  );
// Optional properties for advanced tasks

interface ITask {
  readonly id: TTask["id"];
  parentTask: TBasicTask["parentTask"];
  title: TBasicTask["title"];
  description: TBasicTask["description"];
  priority: TBasicTask["priority"];
  readonly createdAt: TTask["createdAt"];
  readonly updatedAt: TTask["updatedAt"];
  assignedTo: TTask["assignedTo"];
  createdBy: TTask["createdBy"];
  status: TBasicTask["status"];
  tags: TTask["tags"];
  subtasks: TTask["subtasks"];
  comments: TTask["comments"];
  attachments: TTask["attachments"];
  startDate: TBasicTask["startDate"];
  dueDate: TBasicTask["dueDate"];
  readonly endDate: TTask["endDate"];
  location: TBasicTask["location"];
  readonly completed: TTask["completed"];
}
export type TTaskInput = TBasicTask &
  Partial<
    Pick<TTask, "assignedTo" | "tags" | "subtasks" | "attachments" | "comments">
  >;
export class Task implements ITask {
  // Task Identifiers
  private static _idCounter = 0;
  private _id!: TTask["id"];
  private _createdBy: TTask["createdBy"] = "";
  private _createdAt: TTask["createdAt"] = new Date();
  private _updatedAt: TTask["updatedAt"] = new Date();
  private _endDate: TTask["endDate"] = null;
  private _completed: TTask["completed"] = false;
  // Basic Task properties
  private _parentTask: TBasicTask["parentTask"] = null;
  private _title: TBasicTask["title"] = "Untitled Task";
  private _description: TBasicTask["description"] = "No description provided";
  private _priority: TBasicTask["priority"] = 3;
  private _status: TBasicTask["status"] = "Pending";
  private _startDate: TBasicTask["startDate"] = new Date();
  private _dueDate: TBasicTask["dueDate"] = new Date();
  private _location: TBasicTask["location"] = "No location specified";
  // Advanced Task properties
  private _assignedTo: TTask["assignedTo"] = "Unassigned";
  private _tags: TTask["tags"] = [];
  private _subtasks: TTask["subtasks"] = [];
  private _comments: TTask["comments"] = [];
  private _attachments: TTask["attachments"] = [];

  constructor(input: TTaskInput) {
    // Generate a unique ID for the task
    this.generateId();
    // Initialize task properties
    this.updateTask(input);
  }

  get id(): ITask["id"] {
    return this._id;
  }
  get parentTask(): ITask["parentTask"] {
    return this._parentTask;
  }
  set parentTask(value: ITask["parentTask"]) {
    this._parentTask = value;
  }
  get title(): ITask["title"] {
    return this._title;
  }
  set title(value: ITask["title"]) {
    this._title = value;
  }
  get description(): ITask["description"] {
    return this._description;
  }
  set description(value: ITask["description"]) {
    this._description = value;
  }
  get priority(): ITask["priority"] {
    return this._priority;
  }
  set priority(value: ITask["priority"]) {
    this._priority = value;
  }
  get status(): ITask["status"] {
    return this._status;
  }
  set status(value: ITask["status"]) {
    this._status = value;
  }
  get startDate(): ITask["startDate"] {
    return this._startDate;
  }
  set startDate(value: ITask["startDate"]) {
    this._startDate = value;
  }
  get dueDate(): ITask["dueDate"] {
    return this._dueDate;
  }
  set dueDate(value: ITask["dueDate"]) {
    this._dueDate = value;
  }
  get location(): ITask["location"] {
    return this._location;
  }
  set location(value: ITask["location"]) {
    this._location = value;
  }
  get completed(): ITask["completed"] {
    return this._status === "Completed";
  }
  get assignedTo(): ITask["assignedTo"] {
    return this._assignedTo;
  }
  set assignedTo(value: ITask["assignedTo"]) {
    this._assignedTo = value ?? "Unassigned";
  }
  get tags(): ITask["tags"] {
    return this._tags;
  }
  set tags(value: ITask["tags"]) {
    this._tags = value ?? [];
  }
  get subtasks(): ITask["subtasks"] {
    return this._subtasks;
  }
  set subtasks(value: ITask["subtasks"]) {
    this._subtasks = value ?? [];
  }
  get comments(): ITask["comments"] {
    return this._comments;
  }
  set comments(value: ITask["comments"]) {
    this._comments = value ?? [];
  }
  get attachments(): ITask["attachments"] {
    return this._attachments;
  }
  set attachments(value: ITask["attachments"]) {
    this._attachments = value ?? [];
  }
  get createdBy(): ITask["createdBy"] {
    return this._createdBy;
  }
  set createdBy(value: ITask["createdBy"]) {
    this._createdBy = value;
  }
  get createdAt(): ITask["createdAt"] {
    return this._createdAt;
  }
  set createdAt(value: ITask["createdAt"]) {
    this._createdAt = value;
  }
  get updatedAt(): ITask["updatedAt"] {
    return this._updatedAt;
  }
  get endDate(): ITask["endDate"] {
    return this._endDate;
  }
  set endDate(value: ITask["endDate"]) {
    this._endDate = value;
  }

  private generateId() {
    Task._idCounter++;
    this._id = `task_${Task._idCounter}`;
  }
  updateNow(): ITask["updatedAt"] {
    return (this._updatedAt = new Date());
  }
  isCompleted(): boolean {
    return this.completed;
  }
  completeTask(endDate: Date = new Date()) {
    this._status = "Completed";
    this._completed = this.isCompleted();
    this._endDate = endDate;
  }
  reopenTask(newDueDate: Date = new Date()) {
    this._status = "In Progress";
    this._completed = false;
    this._endDate = null;
    this._dueDate = newDueDate;
  }
  updateTask(input: Partial<TTaskInput>) {
    // Update TBasicTask properties within the input
    if (input.parentTask !== undefined) this.parentTask = input.parentTask;
    if (input.title !== undefined) this.title = input.title;
    if (input.description !== undefined) this.description = input.description;
    if (input.priority !== undefined) this.priority = input.priority;
    if (input.status !== undefined) this.status = input.status;
    if (input.startDate !== undefined) this.startDate = input.startDate;
    if (input.dueDate !== undefined) this.dueDate = input.dueDate;
    if (input.location !== undefined) this.location = input.location;
    // Update TAdvancedTask properties within the input
    if (input.assignedTo !== undefined) this.assignedTo = input.assignedTo;
    if (input.tags !== undefined) this.tags = input.tags;
    if (input.subtasks !== undefined) this.subtasks = input.subtasks;
    if (input.comments !== undefined) this.comments = input.comments;
    if (input.attachments !== undefined) this.attachments = input.attachments;
    this.isCompleted();
    this.updateNow();
  }
  clone(updates?: Partial<TTaskInput>): Task {
    // 1. Shallow-copy instance properties and prototype (preserves _id and timestamps without running generateId)
    const copy: Task = Object.assign(
      Object.create(Object.getPrototypeOf(this)),
      this,
    );

    // 2. Clone array references so mutations to subtasks/tags do not mutate the previous state
    copy._tags = [...this._tags];
    copy._subtasks = [...this._subtasks];
    copy._comments = [...this._comments];
    copy._attachments = [...this._attachments];

    // 3. Apply partial updates if provided (runs updateTask and updateNow)
    if (updates) {
      copy.updateTask(updates);
    }
    copy.updateNow();

    return copy;
  }
}