'use server';
/**
 * @fileOverview An AI-powered skill matching flow that connects users based on industry, skills, and funding interests.
 *
 * - aiPoweredSkillMatch - A function that initiates the skill matching process.
 * - AIPoweredSkillMatchInput - The input type for the aiPoweredSkillMatch function.
 * - AIPoweredSkillMatchOutput - The return type for the aiPoweredSkillMatch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredSkillMatchInputSchema = z.object({
  userProfile: z.object({
    role: z.enum(['Entrepreneur', 'Investor', 'Freelancer']).describe('The role of the user.'),
    industry: z.string().describe('The industry the user is involved in.'),
    skills: z.array(z.string()).describe('A list of skills the user possesses.'),
    fundingInterest: z.string().optional().describe('The user funding interest.'),
    startupIdea: z.string().optional().describe('The startup idea of the user'),
    investmentRange: z.string().optional().describe('The investment range of the user'),
    portfolio: z.string().optional().describe('The portfolio of the user'),
    availability: z.string().optional().describe('The user availability'),
  }).describe('The profile of the user requesting skill matches.'),
  otherUserProfiles: z.array(z.object({
    userId: z.string().describe('The ID of the other user.'),
    role: z.enum(['Entrepreneur', 'Investor', 'Freelancer']).describe('The role of the other user.'),
    industry: z.string().describe('The industry the other user is involved in.'),
    skills: z.array(z.string()).describe('A list of skills the other user possesses.'),
    fundingInterest: z.string().optional().describe('The funding interest of the other user.'),
    startupIdea: z.string().optional().describe('The startup idea of the user'),
    investmentRange: z.string().optional().describe('The investment range of the user'),
    portfolio: z.string().optional().describe('The portfolio of the user'),
    availability: z.string().optional().describe('The user availability'),
  })).describe('A list of other user profiles to match against.'),
});
export type AIPoweredSkillMatchInput = z.infer<typeof AIPoweredSkillMatchInputSchema>;

const AIPoweredSkillMatchOutputSchema = z.array(z.object({
  userId: z.string().describe('The ID of the matched user.'),
  matchReason: z.string().describe('The reason why this user is a good match.'),
  matchScore: z.number().describe('The match score for this user'),
}));
export type AIPoweredSkillMatchOutput = z.infer<typeof AIPoweredSkillMatchOutputSchema>;

export async function aiPoweredSkillMatch(input: AIPoweredSkillMatchInput): Promise<AIPoweredSkillMatchOutput> {
  return aiPoweredSkillMatchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredSkillMatchPrompt',
  input: {schema: AIPoweredSkillMatchInputSchema},
  output: {schema: AIPoweredSkillMatchOutputSchema},
  prompt: `You are an AI-powered matchmaking system designed to connect users based on their profiles.

Analyze the requesting user's profile and compare it to the other user profiles provided. For each other user, determine if they are a good match based on industry, skills, and funding interests. Provide a match reason explaining why they are a good match and assign a match score between 0 and 1 representing how strong the match is. Take into account the user roles when determining how good a match is.

Requesting User Profile:
Role: {{{userProfile.role}}}
Industry: {{{userProfile.industry}}}
Skills: {{#each userProfile.skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Funding Interest: {{{userProfile.fundingInterest}}}
Startup Idea: {{{userProfile.startupIdea}}}
Investment Range: {{{userProfile.investmentRange}}}
Portfolio: {{{userProfile.portfolio}}}
Availability: {{{userProfile.availability}}}

Other User Profiles:
{{#each otherUserProfiles}}
User ID: {{{userId}}}
Role: {{{role}}}
Industry: {{{industry}}}
Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Funding Interest: {{{fundingInterest}}}
Startup Idea: {{{startupIdea}}}
Investment Range: {{{investmentRange}}}
Portfolio: {{{portfolio}}}
Availability: {{{availability}}}
{{/each}}
`,
});

const aiPoweredSkillMatchFlow = ai.defineFlow(
  {
    name: 'aiPoweredSkillMatchFlow',
    inputSchema: AIPoweredSkillMatchInputSchema,
    outputSchema: AIPoweredSkillMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

