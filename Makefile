.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1781 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1781 demo
grafico:
	./bin/ara1781 grafico assets/grafico.svg
serve:
	./bin/ara1781 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1781 grafico /tmp/ara1781-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1781-grafico-check.svg
	./bin/ara1781 demo > /dev/null
	./bin/ara1781 plan exemplo/sessao.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
