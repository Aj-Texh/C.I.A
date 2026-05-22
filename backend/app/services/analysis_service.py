from app.analyzers.dependency_analyzer import DependencyAnalyzer
from app.analyzers.impact_analyzer import ImpactAnalyzer


def analyze_project(content):

    dependency_analyzer = DependencyAnalyzer()

    dependencies = dependency_analyzer.analyze(content)

    impact_analyzer = ImpactAnalyzer()

    impact = impact_analyzer.calculate_impact(dependencies)

    return {
        'dependencies': dependencies,
        'impact': impact
    }