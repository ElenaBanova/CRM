import joi from "joi";

export class CommentValidator {
  private static comment = joi.string().trim().min(1).max(100);

  public static create = joi.object({
    comment: this.comment.required(),
  });
}
