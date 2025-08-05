'use server';

/**
 * @fileOverview An AI agent that recommends products based on browsing history and the current product viewed.
 *
 * - getProductRecommendations - A function that handles the product recommendation process.
 * - ProductRecommendationsInput - The input type for the getProductRecommendations function.
 * - ProductRecommendationsOutput - The return type for the getProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationsInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe('The user browsing history as a string of product names.'),
  currentProductId: z.string().describe('The ID of the product currently being viewed.'),
});
export type ProductRecommendationsInput = z.infer<typeof ProductRecommendationsInputSchema>;

const ProductRecommendationsOutputSchema = z.object({
  recommendedProductIds: z
    .array(z.string())
    .describe('An array of product IDs that are recommended for the user.'),
});
export type ProductRecommendationsOutput = z.infer<typeof ProductRecommendationsOutputSchema>;

const PromoteProductToolSchema = z.object({
  productId: z.string().describe('The ID of the product to promote.'),
});

const SuppressProductToolSchema = z.object({
  productId: z.string().describe('The ID of the product to suppress.'),
});

const promoteProduct = ai.defineTool({
  name: 'promoteProduct',
  description: 'Promotes a product as a relevant recommendation.',
  inputSchema: PromoteProductToolSchema,
  outputSchema: z.boolean(),
},
async (input) => {
    // Placeholder implementation: always return true
    console.log(`Tool: promoteProduct called for ${input.productId}`);
    return true;
  }
);

const suppressProduct = ai.defineTool({
  name: 'suppressProduct',
  description: 'Suppresses a product from being recommended.',
  inputSchema: SuppressProductToolSchema,
  outputSchema: z.boolean(),
},
async (input) => {
    // Placeholder implementation: always return true
    console.log(`Tool: suppressProduct called for ${input.productId}`);
    return true;
  }
);

export async function getProductRecommendations(input: ProductRecommendationsInput): Promise<ProductRecommendationsOutput> {
  return productRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productRecommendationsPrompt',
  input: {schema: ProductRecommendationsInputSchema},
  output: {schema: ProductRecommendationsOutputSchema},
  tools: [promoteProduct, suppressProduct],
  prompt: `You are a product recommendation expert for Barakha Shop.

  Based on the user's browsing history and the product they are currently viewing, recommend other products that they might be interested in.

  Browsing History: {{{browsingHistory}}}
  Current Product ID: {{{currentProductId}}}

  Return a list of product IDs that are recommended for the user.
  If a product is similar to one in the browsing history, use the promoteProduct tool to promote it.
  If a product is not relevant, use the suppressProduct tool to suppress it.

  Ensure that the product IDs returned are valid and exist in the product catalog.
  Do not recommend the product that the user is currently viewing.
  Consider complementary products that would enhance the user's experience with the current product.
  Products should be relevant to the browsing history.
  `,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const productRecommendationsFlow = ai.defineFlow(
  {
    name: 'productRecommendationsFlow',
    inputSchema: ProductRecommendationsInputSchema,
    outputSchema: ProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
