class DependencyAnalyzer:

    def analyze(self, content):

        text = content.decode("utf-8")

        lines = text.split("\n")

        imports = []

        for line in lines:
            line = line.strip()

            if line.startswith("import "):
                module = line.replace("import ", "")
                imports.append(module)

            elif line.startswith("from "):
                parts = line.split("import")
                if len(parts) > 1:
                    module = parts[0].replace("from ", "").strip()
                    imports.append(module)

        return imports