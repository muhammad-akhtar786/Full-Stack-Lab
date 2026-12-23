# Agile templates for TaskBoard

## Product backlog (user stories)

| ID | User story | Priority | Points | Acceptance criteria |
|----|------------|----------|--------|---------------------|
| US-1 | As a team member I want to see all tasks so that I know the work. | High | 3 | List loads from the API; loading and error states exist |
| US-2 | As a team member I want to add a task so that nothing is forgotten. | High | 3 | Invalid data shows server messages; success opens the task |
| US-3 | As a scrum master I want a sprint board so that I can track progress. | High | 5 | Three columns; moving a card updates the server |
| US-4 | As a team member I want to filter tasks so that I can find work quickly. | Medium | 2 | Filters live in the URL |
| US-5 | As a developer I want CI to run on every push so that bugs are caught early. | High | 3 | Tests, lint and build run on push and PR |

## Sprint 1 plan

- **Sprint goal:** a working task list with create/read from the API.
- **Length:** 1 week. **Capacity:** 10 story points.
- **Selected stories:** US-1, US-2, US-5.

## Definition of Done

- [ ] Code reviewed (pull request approved)
- [ ] Automated tests written and passing
- [ ] CI pipeline is green
- [ ] No console errors or warnings
- [ ] README or docs updated
- [ ] Demonstrated to the product owner

## Daily stand-up (3 questions)

1. What did I do yesterday?
2. What will I do today?
3. What is blocking me?

## Sprint retrospective

| Went well | Could be better | Action for next sprint (owner) |
|-----------|-----------------|--------------------------------|
|           |                 |                                |
