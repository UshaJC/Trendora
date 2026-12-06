import json

transcript_path = r"C:\Users\Usha J C\.gemini\antigravity\brain\d5f82f01-0210-427f-b54d-caabd8c7dc6b\.system_generated\logs\transcript_full.jsonl"

with open("restored_index.html", "r", encoding="utf-8") as f:
    content = f.read()

# Load line 418 and line 493
lines_to_check = [418, 493]

with open(transcript_path, "r", encoding="utf-8") as f:
    for line_idx, line in enumerate(f):
        if (line_idx + 1) in lines_to_check:
            data = json.loads(line)
            tool_calls = data.get("tool_calls", [])
            for tc in tool_calls:
                args = tc.get("args", {})
                target = args.get("TargetFile", "")
                if "index.html" in target and tc.get("name") == "replace_file_content":
                    target_content = args.get("TargetContent", "")
                    replacement = args.get("ReplacementContent", "")
                    print(f"Applying edit from Line {line_idx+1}...")
                    if target_content in content:
                        content = content.replace(target_content, replacement, 1)
                        print(f"  Successfully applied edit from Line {line_idx+1}!")
                    else:
                        print(f"  Warning: TargetContent not found for Line {line_idx+1}")
                        print("  Target start:", repr(target_content[:50]))

with open("index.html", "w", encoding="utf-8") as f:
    f.write(content)

print(f"Restored index.html complete! Total characters: {len(content)}")

