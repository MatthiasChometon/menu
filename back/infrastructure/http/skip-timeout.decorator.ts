import { SetMetadata } from '@nestjs/common';

export const SKIP_TIMEOUT = 'skipRequestTimeout';

/** For a route whose work is not safe to answer 408 to while it carries on: the
 *  caller would resend and the first attempt would still commit (a photograph
 *  upload). Such a route is bounded by its own limits instead. */
export const SkipTimeout = (): MethodDecorator & ClassDecorator => SetMetadata(SKIP_TIMEOUT, true);
