import {Controller, Dependencies} from '@nestjs/common';

@Controller('tables')
@Dependencies('tablesService')
export class TablesController {

}
