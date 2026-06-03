import { Module } from '@nestjs/common';
import { AppController } from '@/app.controller';
import { AppService } from '@/app.service';
import { LettersModule } from '@/modules/letters/letters.module';
import { CommentsModule } from '@/modules/comments/comments.module';
import { LikesModule } from '@/modules/likes/likes.module';
import { AiModule } from '@/modules/ai/ai.module';

@Module({
  imports: [LettersModule, CommentsModule, LikesModule, AiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
