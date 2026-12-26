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

export const RandomApiResponseSchema = z.object({
  query: z.object({
    random: z.array(z.object({ title: z.string() })),
  }),
});
export type RandomApiResponse = z.infer<typeof RandomApiResponseSchema>;
export const RandomPageSchema = z.object({
  title: z.string(),
  url: z.string()
});
export type RandomPage = z.infer<typeof RandomPageSchema>;