"""
UMBILICA ML Models - Setup and Installation
Complete medical ML model development for pregnancy, postpartum and neonatal care
"""

import setuptools

with open("README.md", "r", encoding="utf-8") as fh:
    long_description = fh.read()

setuptools.setup(
    name="umbilica-ml",
    version="1.0.0",
    author="UMBILICA AI Team",
    description="ML models for maternal and neonatal healthcare",
    long_description=long_description,
    long_description_content_type="text/markdown",
    packages=setuptools.find_packages(),
    classifiers=[
        "Programming Language :: Python :: 3",
        "License :: OSI Approved :: MIT License",
        "Operating System :: OS Independent",
    ],
    python_requires='>=3.8',
    install_requires=[
        'numpy>=1.21.0',
        'pandas>=1.3.0',
        'scikit-learn>=1.0.0',
        'xgboost>=1.5.0',
        'tensorflow>=2.8.0',
        'matplotlib>=3.4.0',
        'seaborn>=0.11.0',
        'requests>=2.26.0',
        'joblib>=1.1.0',
        'scipy>=1.7.0',
        'opencv-python>=4.5.0',
    ]
)
