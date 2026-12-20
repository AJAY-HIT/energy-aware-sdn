# Contributing to Switchboard

Start with the [setup instructions](README.md). Reproduce your change locally and describe the behavior someone else can verify.

## First check

Try a 120 Mbps demand from A to F. The solver must reject the assignment without dropping traffic silently.

Include the three demands, delay cap and selected objective. Preserve shared capacity accounting.

## Submit a change

1. Search the open issues. If a problem is new, include a minimal reproduction and the result you expected.
2. Work on a branch from main. Keep the change focused and add a regression test for a bug fix.
3. Run `node --test` from the repository root. Include any manual checks for behavior the tests do not cover.
4. Open a pull request describing the user impact and any limitations. Update the README for changed behavior.

Use the [security policy](SECURITY.md) for sensitive reports. Contributions are accepted under the [MIT license](LICENSE).
