import json

transcript_path = r"C:\Users\Usha J C\.gemini\antigravity\brain\d5f82f01-0210-427f-b54d-caabd8c7dc6b\.system_generated\logs\transcript_full.jsonl"

last_index_content = None

with open(transcript_path, "r", encoding="utf-8") as f:
    for line_idx, line in enumerate(f):
        if "index.html" in line:
            try:
                data = json.loads(line)
                tool_calls = data.get("tool_calls", [])
                for tc in tool_calls:
                    args = tc.get("args", {})
                    target = args.get("TargetFile", "")
                    if "index.html" in target:
                        print(f"Line {line_idx+1}: Tool {tc.get('name')} on {target}")
                        if "CodeContent" in args:
                            last_index_content = args["CodeContent"]
                            print(f"  Found CodeContent length: {len(last_index_content)}")
            except Exception as e:
                pass

if last_index_content:
    with open("restored_index.html", "w", encoding="utf-8") as out:
        out.write(last_index_content)
    print("Saved restored_index.html successfully!")
else:
    print("No CodeContent found, checking replace_file_content or view_file...")

