'use server'
import { cookies } from 'next/headers';
import { evaluateFlags, flagsClient, getDefinitions } from '@unleash/nextjs';

export async function getServerToggle() {
    try {
        const cookieStore = cookies();

        //   console.log(cookieStore)

        // Get the session ID from cookies or generate a new one
        const sessionId = cookieStore.get('unleash-session-id')?.value || `${Math.floor(Math.random() * 1_000_000_000)}`;

        //   console.log(sessionId)

        // Fetch feature toggle definitions
        const definitions = await getDefinitions({
            unleashUrl: process.env.UNLEASH_SERVER_API_URL, // Explicitly pass the URL
            unleashApiToken: process.env.UNLEASH_SERVER_API_TOKEN,
            fetchOptions: {
                next: { revalidate: 5 }, // Enable caching for 15 seconds
            },
        });

        //   console.log(definitions)

        // Evaluate toggles based on definitions and context (sessionId)
        const { toggles } = evaluateFlags(definitions, {
            sessionId,
        });


        // Create a flags client
        // const flags = flagsClient(toggles);

        //   console.log(flags.isEnabled(tagName))

        // Return the state of the toggle with the specified tag name
        // return flags.isEnabled(tagName);
        

        return toggles;
    } catch (error) {
        console.log('Something went wrong', error.message);
    }
}
