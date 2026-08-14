import { allure } from "allure-playwright";

export async function reportStep(
    stepName: string,
    action: () => Promise<void>
) {

    await allure.step(stepName, async () => {

        await action();

    });

}

export async function setReport(
    epic: string,
    feature: string,
    story: string
) {

    await allure.epic(epic);

    await allure.feature(feature);

    await allure.story(story);

}