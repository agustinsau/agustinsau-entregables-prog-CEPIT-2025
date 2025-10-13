import { NotebooksService } from './notebooks.service';
import { CreateNotebookDto } from './dto/create-notebook.dto';
import { Notebook } from './entities/notebook.entity';
export declare class NotebooksController {
    private readonly notebooksService;
    constructor(notebooksService: NotebooksService);
    getAll(): Promise<Notebook[]>;
    getOneById(id: number): Promise<Notebook | null>;
    create(createNotebookDto: CreateNotebookDto): Promise<Notebook>;
}
