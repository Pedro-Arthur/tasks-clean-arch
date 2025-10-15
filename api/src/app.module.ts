import { Module } from '@nestjs/common';

import { TaskModule } from '@application/modules/task.module';

@Module({
  imports: [TaskModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
