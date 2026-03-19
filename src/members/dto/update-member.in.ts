import { PartialType } from '@nestjs/mapped-types';
import { CreateMemberIn } from './create-member.in';

export class UpdateMemberIn extends PartialType(CreateMemberIn) {}
