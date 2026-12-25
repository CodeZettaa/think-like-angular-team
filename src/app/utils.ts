


function debugEffect(
    name: string,
    run: number,
    data: unknown
) {

    console.group(`[Effect: ${name}] Run #${run}`)

    console.log("Data ", data);

    console.trace("Excution trace")

    console.groupEnd()

}