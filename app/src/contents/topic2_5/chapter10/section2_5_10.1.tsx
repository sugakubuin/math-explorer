import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CauchySequencesAndCompleteness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                距離空間において「収束」という概念を扱う際、その極限値が空間内に存在するかどうかは極めて重要です。
                点の集まりが「一箇所に固まっていく」という性質を、極限値を引き合いに出さずに定義するのが<strong>コーシー列</strong>の概念です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コーシー列の定義</h2>

            <p>
                列の先へ進むほど、点同士の距離がいくらでも小さくなるような点列を定義します。
            </p>

            <ContentBox type="definition" title="Definition 10.1-1 (コーシー列)">
                <p>
                    距離空間 <InlineMath math="(X, d)" /> における点列 <InlineMath math="\{x_n\}" /> が<strong>コーシー列 (Cauchy sequence)</strong> であるとは、
                    任意の <InlineMath math="\varepsilon > 0" /> に対し、ある自然数 <InlineMath math="N" /> が存在して、
                    <BlockMath math="m, n > N \implies d(x_m, x_n) < \varepsilon" />
                    が成り立つことをいう。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-1 (コーシー列の例と非例)">
                <p>実数直線 <InlineMath math="\mathbb{R}" /> の通常の距離で考える。</p>
                <p className="mt-2">(1) <InlineMath math="x_n = 1/n" /> はコーシー列である。<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="N > 1/\varepsilon" /> をとると、<InlineMath math="m, n > N" /> のとき</p>
                <BlockMath math="|x_m - x_n| \leq \max\left\{ \frac{1}{m}, \frac{1}{n} \right\} < \frac{1}{N} < \varepsilon" />
                <p className="mt-2">となる。</p>
                <p className="mt-2">(2) <InlineMath math="x_n = (-1)^n" /> はコーシー列でない。どの <InlineMath math="n" /> についても <InlineMath math="d(x_n, x_{n+1}) = 2" /> であるから、<InlineMath math="\varepsilon = 1" /> に対して条件をみたす <InlineMath math="N" /> は存在しない。</p>
            </ContentBox>

            <p className="mt-4">
                収束する点列は常にコーシー列ですが（三角不等式より容易に示せます）、その逆が成り立つかどうかは空間の性質に依存します。
            </p>

            <ContentBox type="proposition" title="Proposition 10.1-1 (コーシー列の基本性質)">
                <ul className="list-disc list-inside space-y-2">
                    <li>任意の収束点列はコーシー列である。</li>
                    <li>任意のコーシー列は有界である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x_n \to x" /> とし、<InlineMath math="\varepsilon > 0" /> を任意にとる。収束の定義より、ある <InlineMath math="N" /> が存在して、<InlineMath math="n > N" /> ならば <InlineMath math="d(x_n, x) < \varepsilon/2" /> となる。したがって <InlineMath math="m, n > N" /> のとき、三角不等式より</p>
                <BlockMath math="d(x_m, x_n) \leq d(x_m, x) + d(x, x_n) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon" />
                <p className="mt-2">が成り立ち、<InlineMath math="\{x_n\}" /> はコーシー列である。</p>
                <p className="mt-2">(2) <InlineMath math="\varepsilon = 1" /> に対して、<InlineMath math="m, n > N" /> ならば <InlineMath math="d(x_m, x_n) < 1" /> となる <InlineMath math="N" /> をとる。</p>
                <BlockMath math="r = \max\{ d(x_{N+1}, x_1), \dots, d(x_{N+1}, x_N), 1 \}" />
                <p className="mt-2">とおくと、<InlineMath math="n \leq N" /> のとき <InlineMath math="d(x_n, x_{N+1}) \leq r" />、<InlineMath math="n > N" /> のとき <InlineMath math="d(x_n, x_{N+1}) < 1 \leq r" /> であるから、すべての <InlineMath math="n" /> について <InlineMath math="x_n \in B(x_{N+1}; r + 1)" /> である。よって <InlineMath math="\{x_n\}" /> は有界である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                収束する部分列をもつコーシー列は、列全体が同じ極限に収束します。この事実は、完備性を実際に確かめるときに繰り返し使われます。
            </p>

            <ContentBox type="proposition" title="Proposition 10.1-2 (部分列とコーシー列)">
                <p>距離空間 <InlineMath math="(X, d)" /> のコーシー列 <InlineMath math="\{x_n\}" /> が、ある点 <InlineMath math="a \in X" /> に収束する部分列 <InlineMath math="\{x_{n_k}\}" /> をもつならば、<InlineMath math="\{x_n\}" /> 自身も <InlineMath math="a" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> を任意にとる。<InlineMath math="\{x_n\}" /> はコーシー列であるから、<InlineMath math="m, n > N" /> ならば <InlineMath math="d(x_m, x_n) < \varepsilon/2" /> となる <InlineMath math="N" /> がある。部分列は <InlineMath math="a" /> に収束するので、<InlineMath math="n_K > N" /> かつ <InlineMath math="d(x_{n_K}, a) < \varepsilon/2" /> をみたす <InlineMath math="K" /> がとれる。このとき、<InlineMath math="n > N" /> ならば</p>
                <BlockMath math="d(x_n, a) \leq d(x_n, x_{n_K}) + d(x_{n_K}, a) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon" />
                <p className="mt-2">が成り立つ。よって <InlineMath math="x_n \to a" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完備距離空間</h2>

            <p>
                「一箇所に集まっていく点列が、必ずその場所（極限）を見つけられる」ような、穴のない空間を定義します。
            </p>

            <ContentBox type="definition" title="Definition 10.1-2 (完備性)">
                <p>
                    距離空間 <InlineMath math="X" /> において、任意のコーシー列が <InlineMath math="X" /> 内の点に収束するとき、 <InlineMath math="X" /> は<strong>完備 (Complete)</strong> であるという。
                </p>
            </ContentBox>

            <p className="mt-4">
                完備性は距離空間の最も重要な性質の一つであり、微積分や解析学が正しく機能するための基盤となります。
            </p>

            <ContentBox type="example" title="Example 10.1-2 (完備でない例：有理数体)">
                <p>有理数全体 <InlineMath math="\mathbb{Q}" /> に、<InlineMath math="\mathbb{R}" /> の通常の距離を制限した距離空間を考える。<InlineMath math="a_n" /> を <InlineMath math="\sqrt{2}" /> の小数第 <InlineMath math="n" /> 位までの切り捨て（<InlineMath math="a_1 = 1.4" />、<InlineMath math="a_2 = 1.41" />、<InlineMath math="a_3 = 1.414" />、<InlineMath math="\dots" />）とすると、<InlineMath math="a_n" /> は有理数であり、<InlineMath math="|a_n - \sqrt{2}| < 10^{-n}" /> をみたす。</p>
                <p className="mt-2"><InlineMath math="\mathbb{R}" /> において <InlineMath math="a_n \to \sqrt{2}" /> であるから、Proposition 10.1-1 (1) より <InlineMath math="\{a_n\}" /> は <InlineMath math="\mathbb{R}" /> のコーシー列であり、距離は <InlineMath math="\mathbb{R}" /> のものと同じなので <InlineMath math="\mathbb{Q}" /> のコーシー列でもある。</p>
                <p className="mt-2">しかし、<InlineMath math="\{a_n\}" /> は <InlineMath math="\mathbb{Q}" /> では収束しない。仮に <InlineMath math="a_n \to r \in \mathbb{Q}" /> とすると、<InlineMath math="\mathbb{R}" /> でも <InlineMath math="a_n \to r" /> となり、<InlineMath math="\mathbb{R}" /> における極限の一意性から <InlineMath math="r = \sqrt{2}" /> となる。これは <InlineMath math="\sqrt{2}" /> が無理数であることに反する。したがって、<InlineMath math="\mathbb{Q}" /> は完備でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-3 (完備な例：離散距離)">
                <p>離散距離をもつ集合 <InlineMath math="X" /> は完備である。<InlineMath math="\{x_n\}" /> をコーシー列とし、<InlineMath math="\varepsilon = 1/2" /> に対する <InlineMath math="N" /> をとると、<InlineMath math="m, n > N" /> ならば <InlineMath math="d(x_m, x_n) < 1/2" /> であるが、離散距離の値は <InlineMath math="0" /> か <InlineMath math="1" /> なので <InlineMath math="x_m = x_n" /> でなければならない。よって <InlineMath math="\{x_n\}" /> は <InlineMath math="n > N" /> で一定であり、その定数値に収束する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-4 (完備でない例：開区間)">
                <p>開区間 <InlineMath math="(0, 1)" /> に通常の距離を与えた空間は完備でない。<InlineMath math="x_n = 1/n" /> は Example 10.1-1 と同様に <InlineMath math="(0, 1)" /> のコーシー列であるが、<InlineMath math="\mathbb{R}" /> での極限は <InlineMath math="0 \notin (0, 1)" /> であり、極限の一意性より <InlineMath math="(0, 1)" /> のどの点にも収束しない。</p>
                <p className="mt-2">一方、<InlineMath math="(0, 1)" /> は <InlineMath math="\mathbb{R}" /> と同相である（写像 <InlineMath math="x \mapsto \tan(\pi(x - 1/2))" /> が同相写像を与える）。<InlineMath math="\mathbb{R}" /> は完備である（Theorem 10.2-1）から、完備性は同相写像で保たれるとは限らない。</p>
            </ContentBox>


            <p>
                完備な空間の部分集合に対しては、完備性を閉集合かどうかで言い換えることができます。
            </p>

            <ContentBox type="proposition" title="Proposition 10.1-3 (完備空間の部分集合)">
                <p><InlineMath math="(X, d)" /> を完備距離空間とし、<InlineMath math="A \subset X" /> とする。<InlineMath math="A" /> に <InlineMath math="d" /> を制限した距離空間が完備であることと、<InlineMath math="A" /> が <InlineMath math="X" /> の閉集合であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="x \in \overline{A}" /> とする。距離空間では閉包の点は <InlineMath math="A" /> の点列の極限であるから（Proposition 9.2-1）、<InlineMath math="A" /> の点列 <InlineMath math="a_n \to x" /> がある。収束列はコーシー列であるから（Proposition 10.1-1）、<InlineMath math="\{a_n\}" /> は <InlineMath math="A" /> のコーシー列である。<InlineMath math="A" /> は完備なので、<InlineMath math="a_n \to a \in A" /> となる。極限の一意性より <InlineMath math="x = a \in A" /> であり、<InlineMath math="\overline{A} = A" /> が従う。</p>
                <p className="mt-2">(<InlineMath math="\Leftarrow" />) <InlineMath math="A" /> を閉集合とし、<InlineMath math="\{a_n\}" /> を <InlineMath math="A" /> のコーシー列とする。<InlineMath math="\{a_n\}" /> は <InlineMath math="X" /> のコーシー列でもあるから、<InlineMath math="X" /> の完備性より <InlineMath math="a_n \to x \in X" /> となる。<InlineMath math="x" /> は <InlineMath math="A" /> の点列の極限なので <InlineMath math="x \in \overline{A} = A" /> である。よって <InlineMath math="\{a_n\}" /> は <InlineMath math="A" /> の点に収束し、<InlineMath math="A" /> は完備である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題の「完備」は距離に依存した性質であり、位相だけでは決まりません。次の備考で、この点を確認します。
            </p>

            <ContentBox type="remark" title="完備性は距離の性質である">
                <p>完備性はコーシー列を用いて定義されており、距離そのものに依存します。Example 10.1-4 のように、<InlineMath math="\mathbb{R}" /> と同相な <InlineMath math="(0, 1)" /> は完備ではありません。</p>
                <p className="mt-2">同じ位相を与える2つの距離のうち、一方だけが完備であることもあります。<InlineMath math="\mathbb{R}" /> 上の距離 <InlineMath math="\rho(x, y) = |\arctan x - \arctan y|" /> を考えると、<InlineMath math="\arctan" /> は <InlineMath math="(\mathbb{R}, \rho)" /> から開区間 <InlineMath math="(-\pi/2, \pi/2)" />（通常の距離）への等長同型であり、通常の位相における同相写像でもあるので、<InlineMath math="\rho" /> は <InlineMath math="\mathbb{R}" /> の通常の位相を定めます。しかし、<InlineMath math="\{n\}" /> は <InlineMath math="\rho" /> に関するコーシー列であるのに収束しないので、<InlineMath math="(\mathbb{R}, \rho)" /> は完備ではありません。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では「コーシー列と完備性の定義」を学びました。大切な点を次に整理します。続く §10.2 では「完備な距離空間の例」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>コーシー列</strong>：先へ行くほど点同士が無限に近づく列。</li>
                    <li><strong>完備性</strong>：すべてのコーシー列が空間内で「行き先」を持つ性質。空間に「穴がない」ことを意味する。</li>
                    <li><strong>距離的重要性</strong>：完備性は距離の数値に依存する性質であり、同相であっても完備性が保たれるとは限らない（距離空間固有の性質）。</li>
                    <li>閉集合との関係：完備空間の部分集合が完備であることと、閉集合であることは同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
