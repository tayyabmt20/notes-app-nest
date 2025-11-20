import { Injectable, NotFoundException } from '@nestjs/common';
import { Note } from './note.entity';

@Injectable()
export class NotesService {
  private notes: Note[] = [];
  private idCounter = 1;

  create(title: string, content: string): Note {
    const note: Note = {
      id: this.idCounter++,
      title,
      content,
    };
    this.notes.push(note);
    return note;
  }

  findAll(): Note[] {
    return this.notes;
  }

  findOne(id: number): Note {
    const note = this.notes.find(n => n.id === id);
    if (!note) throw new NotFoundException('Note not found');
    return note;
  }

  update(id: number, title: string, content: string): Note {
    const note = this.findOne(id);
    note.title = title;
    note.content = content;
    return note;
  }

  remove(id: number): void {
    const index = this.notes.findIndex(n => n.id === id);
    if (index === -1) throw new NotFoundException('Note not found');
    this.notes.splice(index, 1);
  }
}
