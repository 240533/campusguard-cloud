var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

app.UseCors("AllowAll");
app.UseSwagger();
app.UseSwaggerUI();

var guards = new List<Guard>
{
    new Guard { Id = "GRD-001", Name = "Ahmed Khan",  Zone = "Main Gate",    Status = "ACTIVE", Signal = 92, Incidents = 0 },
    new Guard { Id = "GRD-002", Name = "Sara Malik",  Zone = "Block-A",      Status = "PATROL", Signal = 78, Incidents = 1 },
    new Guard { Id = "GRD-003", Name = "Bilal Raza",  Zone = "Parking Lot",  Status = "ALERT",  Signal = 65, Incidents = 2 },
    new Guard { Id = "GRD-004", Name = "Fatima Noor", Zone = "Library",      Status = "ACTIVE", Signal = 88, Incidents = 0 },
    new Guard { Id = "GRD-005", Name = "Usman Ali",   Zone = "Admin Block",  Status = "ALERT",  Signal = 45, Incidents = 1 },
    new Guard { Id = "GRD-006", Name = "Hina Shah",   Zone = "Labs",         Status = "PATROL", Signal = 81, Incidents = 0 },
};

app.MapGet("/api/status", () => new {
    service = "CampusGuard API",
    version = "1.0.0",
    status = "running",
    timestamp = DateTime.UtcNow
});

app.MapGet("/api/guards", () => guards);

app.MapGet("/api/guards/{id}", (string id) =>
{
    var guard = guards.FirstOrDefault(g => g.Id == id);
    return guard is not null ? Results.Ok(guard) : Results.NotFound();
});

app.MapPost("/api/guards/{id}/status", (string id, StatusUpdate update) =>
{
    var guard = guards.FirstOrDefault(g => g.Id == id);
    if (guard is null) return Results.NotFound();
    guard.Status = update.Status;
    if (update.Status == "ALERT") guard.Incidents++;
    return Results.Ok(guard);
});

app.MapGet("/api/zones", () => new[]
{
    new { Zone = "Main Gate",    Status = "CLEAR",    GuardsAssigned = 1 },
    new { Zone = "Block-A",      Status = "WATCHING", GuardsAssigned = 1 },
    new { Zone = "Library",      Status = "CLEAR",    GuardsAssigned = 1 },
    new { Zone = "Parking Lot",  Status = "BREACH",   GuardsAssigned = 1 },
    new { Zone = "Cafeteria",    Status = "CLEAR",    GuardsAssigned = 0 },
    new { Zone = "Labs",         Status = "WATCHING", GuardsAssigned = 1 },
    new { Zone = "Admin Block",  Status = "BREACH",   GuardsAssigned = 1 },
    new { Zone = "Sports Ground",Status = "CLEAR",    GuardsAssigned = 0 },
});

app.Run();

record Guard
{
    public string Id { get; set; } = "";
    public string Name { get; set; } = "";
    public string Zone { get; set; } = "";
    public string Status { get; set; } = "ACTIVE";
    public double Signal { get; set; } = 80;
    public int Incidents { get; set; } = 0;
}

record StatusUpdate(string Status);
