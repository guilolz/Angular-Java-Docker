package com.example.todoapi.Controller;

import com.example.todoapi.Model.TaskRepository;
import com.example.todoapi.task.dto.CreateTaskRequest;
import com.example.todoapi.task.dto.TaskDTO;
import com.example.todoapi.Model.Task;
import com.example.todoapi.task.dto.UpdateTaskRequest;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:4200") // libera o Angular dev server
public class Controller {

    private final TaskRepository repo;

    public Controller(TaskRepository repo) {
        this.repo = repo;
    }

    private TaskDTO toDTO(Task t) {
        return new TaskDTO(t.getId(), t.getTitle(), t.isDone());
    }

    @GetMapping
    public List<TaskDTO> list() {
        return repo.findAll().stream().map(this::toDTO).toList();
    }

    @PostMapping
    public ResponseEntity<TaskDTO> create(@Valid @RequestBody CreateTaskRequest req) {
        Task t = new Task();
        t.setTitle(req.title());
        Task saved = repo.save(t);
        return ResponseEntity.created(URI.create("/api/tasks/" + saved.getId())).body(toDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskDTO> update(@PathVariable Long id, @RequestBody UpdateTaskRequest req) {
        return repo.findById(id)
            .map(t -> {
                if (req.title() != null) t.setTitle(req.title());
                if (req.done() != null)  t.setDone(req.done());
                return ResponseEntity.ok(toDTO(repo.save(t)));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}

