class ImpactAnalyzer:

    def calculate_impact(self, dependencies):

        return {
            'total_dependencies': len(dependencies),
            'affected_modules': dependencies
        }