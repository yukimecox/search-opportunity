import z from "zod";

export const SearchResponseSchema = z.object({
  pages: z.array(
    z.object({
      id: z.number(),
      key: z.string(),
      title: z.string()
    })
  )
});
export type SearchResponse = z.infer<typeof SearchResponseSchema>;
export type PageResult = {
  id: number;
  title: string;
  url: string;
};