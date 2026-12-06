import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_3_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>集合 <InlineMath math="X" /> 上の <InlineMath math="\sigma" />-加法族の定義を述べよ。また、有限加法族の定義とどの条件が異なるかを答えよ。</p>
                    <ExerciseSolution>
                        <p>集合族 <InlineMath math="\mathcal{A} \subset 2^X" /> が次の3条件を満たすとき、<InlineMath math="\mathcal{A}" /> を <InlineMath math="X" /> 上の <InlineMath math="\sigma" />-加法族という（Definition 1.1-2）。</p>
                        <p>(1) <InlineMath math="X \in \mathcal{A}" /> である。</p>
                        <p>(2) <InlineMath math="A \in \mathcal{A}" /> ならば <InlineMath math="A^c \in \mathcal{A}" /> である。</p>
                        <p>(3) <InlineMath math="A_1, A_2, \dots \in \mathcal{A}" /> ならば <InlineMath math="\displaystyle \bigcup_{n=1}^\infty A_n \in \mathcal{A}" /> である。</p>
                        <p className="mt-4">有限加法族（Definition 1.1-1）では、条件 (3) が「<InlineMath math="A, B \in \mathcal{A}" /> ならば <InlineMath math="A \cup B \in \mathcal{A}" />」、すなわち有限個の和集合で閉じることに弱められている。<InlineMath math="\sigma" />-加法族は可算個の和集合で閉じることを要求する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p>測度空間 <InlineMath math="(X, \mathcal{A}, \mu)" /> において、点 <InlineMath math="x" /> に関する性質 <InlineMath math="P(x)" /> が <InlineMath math="\mu" />-ほとんど至るところ（<InlineMath math="\mu" />-a.e.）成り立つことの定義を述べよ。また、<InlineMath math="(\mathbb{R}, \mathcal{B}(\mathbb{R}))" /> 上のディラック測度 <InlineMath math="\delta_0" /> について、性質「<InlineMath math="x = 0" />」が <InlineMath math="\delta_0" />-a.e. で成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>ある零集合 <InlineMath math="N \in \mathcal{A}" />（<InlineMath math="\mu(N) = 0" />）があって、<InlineMath math="x \notin N" /> ならば <InlineMath math="P(x)" /> が成り立つとき、<InlineMath math="P" /> は <InlineMath math="\mu" />-a.e. で成り立つという（Definition 1.2-3）。</p>
                        <p className="mt-4"><InlineMath math="N = \mathbb{R} \setminus \{0\}" /> は開集合なのでボレル集合であり、<InlineMath math="0 \notin N" /> より <InlineMath math="\delta_0(N) = 0" /> である。<InlineMath math="x \notin N" /> ならば <InlineMath math="x = 0" /> なので、性質「<InlineMath math="x = 0" />」は <InlineMath math="\delta_0" />-a.e. で成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>(1) 外測度 <InlineMath math="\mu^*" /> について、集合 <InlineMath math="A \subset X" /> がカラテオドリ可測であることの定義を述べよ。</p>
                    <p>(2) 測度空間が完備であることの定義を述べよ。また、カントール集合 <InlineMath math="C" /> の任意の部分集合がルベーグ可測である理由を答えよ。</p>
                    <ExerciseSolution>
                        <p>(1) すべての <InlineMath math="E \subset X" /> について</p>
                        <BlockMath math="\mu^*(E) = \mu^*(E \cap A) + \mu^*(E \cap A^c)" />
                        <p>が成り立つことである（Definition 1.3-2）。</p>
                        <p className="mt-4">(2) 測度空間 <InlineMath math="(X, \mathcal{A}, \mu)" /> が完備であるとは、零集合の任意の部分集合が <InlineMath math="\mathcal{A}" /> に属することである（Definition 1.4-2）。カントール集合は <InlineMath math="\lambda(C) = 0" /> を満たし（Example 1.4-7）、<InlineMath math="(\mathbb{R}, \mathcal{L}, \lambda)" /> は完備である（Proposition 1.4-3）。よって <InlineMath math="C" /> の任意の部分集合はルベーグ可測であり、その測度は <InlineMath math="0" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p><InlineMath math="X = \{1, 2, 3, 4\}" />、<InlineMath math="\mathcal{E} = \{\{1\}, \{2\}\}" /> とする。<InlineMath math="\mathcal{E}" /> から生成される <InlineMath math="\sigma" />-加法族 <InlineMath math="\sigma(\mathcal{E})" /> の元をすべて求めよ。</p>
                    <ExerciseSolution>
                        <p>次の8個の集合からなる族を <InlineMath math="\mathcal{F}" /> とおく。</p>
                        <BlockMath math="\begin{aligned} \mathcal{F} = \{&\emptyset, \{1\}, \{2\}, \{3, 4\}, \{1, 2\}, \\ &\{1, 3, 4\}, \{2, 3, 4\}, X\} \end{aligned}" />
                        <p><b><InlineMath math="\mathcal{F}" /> は <InlineMath math="\sigma" />-加法族である</b>：<InlineMath math="\mathcal{F}" /> は、互いに素な3つの集合 <InlineMath math="\{1\}, \{2\}, \{3, 4\}" /> のうちいくつかの和集合全体（<InlineMath math="2^3 = 8" /> 個）である。補集合は残りの集合の和集合であり、和集合も選んだ集合を合わせた和集合なので、<InlineMath math="\mathcal{F}" /> は補集合と和集合で閉じている。<InlineMath math="\mathcal{F}" /> は有限なので、可算和も有限和に帰着する。<InlineMath math="X \in \mathcal{F}" /> でもある。</p>
                        <p className="mt-4"><b>最小性</b>：<InlineMath math="\mathcal{E}" /> を含む任意の <InlineMath math="\sigma" />-加法族 <InlineMath math="\mathcal{G}" /> は、<InlineMath math="\{1\}, \{2\}" /> とその和 <InlineMath math="\{1, 2\}" />、補集合 <InlineMath math="\{3, 4\}" /> を含む（Proposition 1.1-1）。したがって3つの集合 <InlineMath math="\{1\}, \{2\}, \{3, 4\}" /> の和集合をすべて含み、<InlineMath math="\mathcal{F} \subset \mathcal{G}" /> である。</p>
                        <p className="mt-4">以上と Definition 1.1-3 より、<InlineMath math="\sigma(\mathcal{E}) = \mathcal{F}" /> であり、元は上の8個である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="x \in [0, 1)" /> を10進展開する（有限小数は <InlineMath math="0.25 = 0.25000\dots" /> のように、末尾が <InlineMath math="0" /> の続く展開を用いる）。展開のどの桁にも数字 <InlineMath math="7" /> が現れない <InlineMath math="x" /> 全体を <InlineMath math="E" /> とする。<InlineMath math="E" /> がボレル集合であることを示し、ルベーグ測度 <InlineMath math="\lambda(E)" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>小数第1位から第 <InlineMath math="n" /> 位までに <InlineMath math="7" /> が現れない <InlineMath math="x \in [0, 1)" /> 全体を <InlineMath math="E_n" /> とする。採用した展開の約束のもとで、<InlineMath math="x" /> の最初の <InlineMath math="n" /> 桁が <InlineMath math="d_1 \dots d_n" /> であることは、<InlineMath math="k = d_1 \dots d_n" />（10進整数）について次と同値である。</p>
                        <BlockMath math="x \in \Bigl[\frac{k}{10^n},\ \frac{k + 1}{10^n}\Bigr)" />
                        <p>よって <InlineMath math="E_n" /> は、<InlineMath math="7" /> を含まない桁の並び <InlineMath math="9^n" /> 通りに対応する、互いに素な長さ <InlineMath math="10^{-n}" /> の区間の和であり、ボレル集合で</p>
                        <BlockMath math="\lambda(E_n) = \frac{9^n}{10^n} = \Bigl(\frac{9}{10}\Bigr)^n" />
                        <p>である（Theorem 1.4-1、Proposition 1.2-1 (1)）。</p>
                        <p className="mt-4"><InlineMath math="\displaystyle E = \bigcap_n E_n" /> なので、<InlineMath math="E" /> はボレル集合である（Proposition 1.1-1 (2)）。<InlineMath math="E_1 \supset E_2 \supset \cdots" /> かつ <InlineMath math="\lambda(E_1) = 9/10 < \infty" /> なので、測度の上からの連続性（Theorem 1.2-1 (2)）より</p>
                        <BlockMath math="\lambda(E) = \lim_{n \to \infty} \Bigl(\frac{9}{10}\Bigr)^n = 0" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>カントール関数 <InlineMath math="c" /> とは、カントール集合 <InlineMath math="C" /> の点 <InlineMath math="\displaystyle x = \sum_k d_k 3^{-k}" />（<InlineMath math="d_k \in \{0, 2\}" />）に対して <InlineMath math="\displaystyle c(x) = \sum_k (d_k / 2) 2^{-k}" /> とし、取り除かれた開区間の上では端点での値をとる定数として <InlineMath math="[0, 1]" /> に拡張した関数である。次の値を求めよ。</p>
                    <p>(1) <InlineMath math="c(3/4)" /></p>
                    <p>(2) <InlineMath math="c(1/10)" /></p>
                    <p>(3) <InlineMath math="c(1/2)" /> と <InlineMath math="h(3/4)" />（ただし <InlineMath math="h(x) = x + c(x)" />）</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="3/4" /> に <InlineMath math="3" /> を掛けると <InlineMath math="9/4 = 2 + 1/4" />、<InlineMath math="1/4" /> に <InlineMath math="3" /> を掛けると <InlineMath math="3/4 = 0 + 3/4" /> となり、以後これを繰り返す。よって <InlineMath math="3/4 = 0.\overline{20}_{(3)}" /> であり、桁は <InlineMath math="0, 2" /> だけなので <InlineMath math="3/4 \in C" /> である。Definition 1.5-1 より</p>
                        <BlockMath math="c(3/4) = 0.\overline{10}_{(2)} = \sum_{m=1}^\infty 4^{-m} \cdot 2 = \frac{2}{3}" />
                        <p>である。</p>
                        <p className="mt-4">(2) 同様に <InlineMath math="1/10" /> を3倍していくと、整数部分は <InlineMath math="0, 0, 2, 2" /> となり、小数部分は <InlineMath math="3/10, 9/10, 7/10, 1/10" /> と変わって元に戻る。よって <InlineMath math="1/10 = 0.\overline{0022}_{(3)} \in C" /> であり、</p>
                        <BlockMath math="c(1/10) = 0.\overline{0011}_{(2)} = \frac{3}{2^4 - 1} = \frac{1}{5}" />
                        <p>である（循環節 <InlineMath math="0011_{(2)} = 3" />）。</p>
                        <p className="mt-4">(3) <InlineMath math="1/2 = 0.111\dots_{(3)}" /> は桁 <InlineMath math="1" /> を含み、取り除かれた区間 <InlineMath math="(1/3, 2/3)" /> に属する。この区間上で <InlineMath math="c = c(1/3) = 1/2" /> なので（Example 1.5-3）、<InlineMath math="c(1/2) = 1/2" /> である。また (1) より</p>
                        <BlockMath math="h(3/4) = \frac{3}{4} + \frac{2}{3} = \frac{17}{12}" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="X = \{1, 2, 3, 4\}" />、<InlineMath math="\mathcal{A} = \{\emptyset, \{1, 2\}, \{3, 4\}, X\}" /> とし、測度 <InlineMath math="\mu" /> を <InlineMath math="\mu(\{1, 2\}) = 0" />、<InlineMath math="\mu(\{3, 4\}) = 1" /> で定める。測度空間 <InlineMath math="(X, \mathcal{A}, \mu)" /> の完備化 <InlineMath math="(X, \overline{\mathcal{A}}, \overline{\mu})" /> を求めよ。また <InlineMath math="\overline{\mathcal{A}} \neq 2^X" /> であることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>完備化は、<InlineMath math="A \in \mathcal{A}" /> と零集合に含まれる集合 <InlineMath math="N" /> による <InlineMath math="A \cup N" /> 全体と、<InlineMath math="\overline{\mu}(A \cup N) = \mu(A)" /> で与えられる（Theorem 1.6-1）。</p>
                        <p className="mt-4">零集合は <InlineMath math="\emptyset" /> と <InlineMath math="\{1, 2\}" /> なので、<InlineMath math="N" /> としてとれるのは <InlineMath math="\emptyset, \{1\}, \{2\}, \{1, 2\}" /> である。<InlineMath math="A" /> ごとに <InlineMath math="A \cup N" /> を求めると次のようになる。</p>
                        <p><InlineMath math="A = \emptyset" /> または <InlineMath math="\{1, 2\}" />：<InlineMath math="\emptyset, \{1\}, \{2\}, \{1, 2\}" />（<InlineMath math="\overline{\mu} = 0" />）</p>
                        <p><InlineMath math="A = \{3, 4\}" /> または <InlineMath math="X" />：<InlineMath math="\{3, 4\}, \{1, 3, 4\}, \{2, 3, 4\}, X" />（<InlineMath math="\overline{\mu} = 1" />）</p>
                        <p className="mt-4">したがって <InlineMath math="\overline{\mathcal{A}}" /> はこれら8個の集合からなり、<InlineMath math="\overline{\mu}(E)" /> は <InlineMath math="E \supset \{3, 4\}" /> のとき <InlineMath math="1" />、<InlineMath math="E \subset \{1, 2\}" /> のとき <InlineMath math="0" /> である。</p>
                        <p className="mt-4"><InlineMath math="\{3\}" /> は上の8個のどれでもないので、<InlineMath math="\overline{\mathcal{A}} \neq 2^X" /> である。<InlineMath math="\{3\}" /> は正の測度をもつ集合 <InlineMath math="\{3, 4\}" /> の一部であり、零集合の部分集合ではないので、完備化しても可測にならない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={8}>
                    <p>(1) 測度空間 <InlineMath math="(X, \mathcal{A}, \mu)" /> と <InlineMath math="A_1, A_2, \dots \in \mathcal{A}" /> について、<InlineMath math="\displaystyle \sum_n \mu(A_n) < \infty" /> ならば、上極限集合</p>
                    <BlockMath math="\limsup_{n \to \infty} A_n = \bigcap_{n=1}^\infty \bigcup_{k=n}^\infty A_k" />
                    <p>は零集合であることを証明せよ（ボレル＝カンテリの補題）。</p>
                    <p>(2) ほとんどすべての <InlineMath math="x \in [0, 1]" /> について、<InlineMath math="|x - p/q| < q^{-3}" /> をみたす整数 <InlineMath math="p" /> が存在するような正の整数 <InlineMath math="q" /> は有限個しかないことを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="\limsup A_n" /> は可測である（Proposition 1.1-1 (3)）。任意の <InlineMath math="n" /> について <InlineMath math="\displaystyle \limsup A_k \subset \bigcup_{k \ge n} A_k" /> なので、単調性と可算劣加法性（Proposition 1.2-1）より</p>
                        <BlockMath math="\mu\Bigl(\limsup_{k \to \infty} A_k\Bigr) \le \sum_{k=n}^\infty \mu(A_k)" />
                        <p>である。右辺は収束する級数の第 <InlineMath math="n" /> 項以降の和なので、<InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束する。よって <InlineMath math="\mu(\limsup A_n) = 0" /> である。</p>
                        <p className="mt-4">(2) <InlineMath math="(\mathbb{R}, \mathcal{L}, \lambda)" /> で考える。正の整数 <InlineMath math="q" /> について</p>
                        <BlockMath math="A_q = [0, 1] \cap \bigcup_{p \in \mathbb{Z}} \Bigl(\frac{p}{q} - \frac{1}{q^3},\ \frac{p}{q} + \frac{1}{q^3}\Bigr)" />
                        <p>とおく。<InlineMath math="x \in [0, 1]" /> かつ <InlineMath math="|x - p/q| < q^{-3} \le 1" /> ならば <InlineMath math="-1 < p/q < 2" />、すなわち <InlineMath math="-q < p < 2q" /> なので、和に寄与する <InlineMath math="p" /> は高々 <InlineMath math="3q" /> 個である。各区間の長さは <InlineMath math="2q^{-3}" /> なので、劣加法性より</p>
                        <BlockMath math="\lambda(A_q) \le 3q \cdot \frac{2}{q^3} = \frac{6}{q^2}" />
                        <p>であり、<InlineMath math="\displaystyle \sum_q 6/q^2 < \infty" /> である。(1) より <InlineMath math="\lambda(\limsup A_q) = 0" /> である。</p>
                        <p className="mt-4"><InlineMath math="x \in [0, 1] \setminus \limsup A_q" /> ならば、ある <InlineMath math="n" /> があって <InlineMath math="k \ge n" /> のとき <InlineMath math="x \notin A_k" /> である。すなわち条件をみたす <InlineMath math="q" /> は <InlineMath math="n - 1" /> 以下に限られ、有限個である。<InlineMath math="\limsup A_q" /> は零集合なので、主張はほとんどすべての <InlineMath math="x" /> について成り立つ（Definition 1.2-3）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="A \subset \mathbb{R}" /> をルベーグ可測集合で <InlineMath math="\lambda(A) < \infty" /> とする。任意の <InlineMath math="\varepsilon > 0" /> について、有限個の開区間の和集合 <InlineMath math="V" /> で</p>
                    <BlockMath math="\lambda(A \triangle V) < \varepsilon" />
                    <p>をみたすものが存在することを示せ。ここで <InlineMath math="A \triangle V = (A \setminus V) \cup (V \setminus A)" /> は対称差である。</p>
                    <ExerciseSolution>
                        <p>Theorem 1.4-1 より <InlineMath math="\lambda(A) = \lambda^*(A)" /> であり、ルベーグ外測度の定義（Definition 1.4-1）より、開区間の列 <InlineMath math="\{I_n\}" /> で</p>
                        <BlockMath math="A \subset \bigcup_{n=1}^\infty I_n, \qquad \sum_{n=1}^\infty |I_n| < \lambda(A) + \frac{\varepsilon}{2}" />
                        <p>をみたすものがとれる。<InlineMath math="U = \bigcup I_n" /> は開集合で、可算劣加法性より <InlineMath math="\lambda(U) \le \sum |I_n| < \infty" /> である。<InlineMath math="A \subset U" /> と Proposition 1.2-1 (2) より</p>
                        <BlockMath math="\lambda(U \setminus A) = \lambda(U) - \lambda(A) < \frac{\varepsilon}{2}" />
                        <p>である。</p>
                        <p className="mt-4">級数 <InlineMath math="\sum |I_n|" /> は収束するので、<InlineMath math="\displaystyle \sum_{n > N} |I_n| < \varepsilon/2" /> となる <InlineMath math="N" /> がある。<InlineMath math="V = I_1 \cup \dots \cup I_N" /> とおく。</p>
                        <p><InlineMath math="\displaystyle A \setminus V \subset \bigcup_{n > N} I_n" /> より、<InlineMath math="\displaystyle \lambda(A \setminus V) \le \sum_{n > N} |I_n| < \varepsilon/2" /> である。</p>
                        <p><InlineMath math="V \setminus A \subset U \setminus A" /> より、<InlineMath math="\lambda(V \setminus A) < \varepsilon/2" /> である。</p>
                        <p className="mt-4">したがって <InlineMath math="\lambda(A \triangle V) \le \lambda(A \setminus V) + \lambda(V \setminus A) < \varepsilon" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p><InlineMath math="\mu" /> を <InlineMath math="(\mathbb{R}, \mathcal{B}(\mathbb{R}))" /> 上の測度とし、すべての <InlineMath math="E \in \mathcal{B}(\mathbb{R})" /> と <InlineMath math="t \in \mathbb{R}" /> について <InlineMath math="\mu(E + t) = \mu(E)" /> であるとする（<InlineMath math="E + t" /> がボレル集合であることは用いてよい）。<InlineMath math="c = \mu((0, 1]) < \infty" /> ならば、<InlineMath math="\mathcal{B}(\mathbb{R})" /> 上で <InlineMath math="\mu = c\lambda" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p><b>Step 1（有理数の長さ）</b>：正の整数 <InlineMath math="n" /> について、<InlineMath math="(0, 1]" /> は互いに素な <InlineMath math="n" /> 個の区間 <InlineMath math="(0, 1/n] + (k - 1)/n" />（<InlineMath math="k = 1, \dots, n" />）の和である。平行移動不変性と有限加法性より <InlineMath math="c = n\mu((0, 1/n])" />、すなわち <InlineMath math="\mu((0, 1/n]) = c/n" /> である。同様に <InlineMath math="(0, m/n]" /> は <InlineMath math="(0, 1/n]" /> の <InlineMath math="m" /> 個の平行移動の互いに素な和なので、<InlineMath math="\mu((0, m/n]) = cm/n" /> である。よって正の有理数 <InlineMath math="r" /> について <InlineMath math="\mu((0, r]) = cr" /> である。</p>
                        <p className="mt-4"><b>Step 2（一般の区間）</b>：<InlineMath math="s > 0" /> を実数とし、有理数の減少列 <InlineMath math="p_k \downarrow s" /> をとる。<InlineMath math="\displaystyle \bigcap_k (0, p_k] = (0, s]" /> で <InlineMath math="\mu((0, p_1]) = cp_1 < \infty" /> なので、測度の上からの連続性（Theorem 1.2-1 (2)）より</p>
                        <BlockMath math="\mu((0, s]) = \lim_{k \to \infty} cp_k = cs" />
                        <p>である。<InlineMath math="a < b" /> について <InlineMath math="(a, b] = (0, b - a] + a" /> なので、<InlineMath math="\mu((a, b]) = c(b - a) = c\lambda((a, b])" /> である。</p>
                        <p className="mt-4"><b>Step 3（一意性）</b>：<InlineMath math="\mathcal{P} = \{(a, b] \mid a < b\} \cup \{\emptyset\}" /> とおく。2つの半開区間の共通部分は半開区間か空集合なので、<InlineMath math="\mathcal{P}" /> は <InlineMath math="\pi" /> 系であり（Definition 1.1-5）、Proposition 1.1-3 (2) より <InlineMath math="\sigma(\mathcal{P}) = \mathcal{B}(\mathbb{R})" /> である。Step 2 より <InlineMath math="\mathcal{P}" /> 上で <InlineMath math="\mu = c\lambda" /> であり、<InlineMath math="P_n = (-n, n]" /> は <InlineMath math="\mathcal{P}" /> の増大列で <InlineMath math="\bigcup P_n = \mathbb{R}" />、<InlineMath math="\mu(P_n) = 2cn < \infty" /> を満たす。<InlineMath math="c\lambda" /> も <InlineMath math="\mathcal{B}(\mathbb{R})" /> 上の測度なので、測度の一意性（Theorem 1.2-2）より <InlineMath math="\mathcal{B}(\mathbb{R})" /> 上で <InlineMath math="\mu = c\lambda" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
