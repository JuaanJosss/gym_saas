import z from 'zod';
import { CreateMemberDtoSchema } from './create-member.dto.js';

export const UpdateMemberDto = CreateMemberDtoSchema.partial()

export type IUpdateMemberDTO = z.infer<typeof UpdateMemberDto>