import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExtensionOfUniformlyContinuousFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「連続であるか」という性質は関数の部分的な定義（稠密な部分集合上など）から、その「隙間」を埋めていく際に非常に役立ちます。
                しかし、単なる「各点での連続性」だけでは、隙間を埋める（延長する）際に関数の値が暴れたり発散したりしてしまい、うまく定義全体に拡張できるとは限りません。
                ここで「一様連続性」という強力な制約が大いに活躍します。本節では、一様連続関数だからこそ可能となる「関数の連続延長（一意の拡張）」の定理を扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一様連続関数の延長定理</h2>

            <p>
                ここでは、区間内の「稠密な点の集合」上でのみ関数が定義されていたとします。例えば、実数における有理数全体の集合 <InlineMath math="\mathbb{Q}" /> の上でだけ関数 <InlineMath math="f" /> が定義されている状況を想像してください。
                この関数が有理数上で「連続」であるだけでは、その関数をすべての実数上に拡張することは不可能かもしれません。しかし「一様連続」ならば、すき間なく一意に拡張できるのです。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (一様連続関数の連続延長)">
                <p>
                    区間 <InlineMath math="I" /> の稠密な部分集合 <InlineMath math="D \subset I" /> 上で定義された関数 <InlineMath math="f: D \to \mathbb{R}" /> が<strong>一様連続</strong>であるとする。
                    このとき、<InlineMath math="f" /> は <InlineMath math="I" /> 全体における連続関数 <InlineMath math="\tilde{f}: I \to \mathbb{R}" /> に<strong>一意に</strong>拡張（延長）できる。
                    さらに、その拡張された関数 <InlineMath math="\tilde{f}" /> もまた <InlineMath math="I" /> 上で一様連続となる。
                </p>
            </ContentBox>

            <p>
                この定理の証明の核心は、実数の完備性（コーシー列は収束する）と、一様連続性が「コーシー列をコーシー列に移す」という性質にあります。
            </p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in D" /> に対しては <InlineMath math="\tilde{f}(x) = f(x)" /> となるように、次の3つの段階で <InlineMath math="\tilde{f}" /> を構成する。</p>
                <p className="mt-2"><b>段階1（コーシー列の保存）</b>：<InlineMath math="\{x_n\}" /> を <InlineMath math="D" /> 内のコーシー列とする。<InlineMath math="\varepsilon > 0" /> に対して、一様連続性から <InlineMath math="|x - y| < \delta" /> ならば <InlineMath math="|f(x) - f(y)| < \varepsilon" /> となる <InlineMath math="\delta > 0" /> をとる。<InlineMath math="\{x_n\}" /> はコーシー列であるから、ある <InlineMath math="N" /> があって <InlineMath math="m, n \ge N" /> ならば <InlineMath math="|x_m - x_n| < \delta" /> となり、したがって <InlineMath math="|f(x_m) - f(x_n)| < \varepsilon" /> である。よって <InlineMath math="\{f(x_n)\}" /> もコーシー列である。</p>
                <p className="mt-2"><b>段階2（拡張の定義）</b>：<InlineMath math="a \in I" /> とする。<InlineMath math="D" /> は <InlineMath math="I" /> で稠密であるから、<InlineMath math="a" /> に収束する <InlineMath math="D" /> 内の数列 <InlineMath math="\{x_n\}" /> がとれる。収束列はコーシー列であるから、段階1により <InlineMath math="\{f(x_n)\}" /> はコーシー列であり、実数の完備性（Theorem 3.3-1）により収束する。この極限を <InlineMath math="\tilde{f}(a)" /> と定める。<InlineMath math="a" /> に収束する別の数列 <InlineMath math="\{y_n\}" /> をとると、<InlineMath math="|x_n - y_n| \to 0" /> であるから、一様連続性により <InlineMath math="|f(x_n) - f(y_n)| \to 0" /> となり、<InlineMath math="\lim f(y_n) = \lim f(x_n)" /> である。したがって <InlineMath math="\tilde{f}(a)" /> は数列の取り方によらない。<InlineMath math="a \in D" /> のときは定数列 <InlineMath math="x_n = a" /> をとれば <InlineMath math="\tilde{f}(a) = f(a)" /> である。</p>
                <p className="mt-2"><b>段階3（一様連続性）</b>：<InlineMath math="\varepsilon > 0" /> に対して、<InlineMath math="f" /> の一様連続性から <InlineMath math="|x - y| < \delta" /> ならば <InlineMath math="|f(x) - f(y)| < \varepsilon/2" /> となる <InlineMath math="\delta > 0" /> をとる。<InlineMath math="a, b \in I" />、<InlineMath math="|a - b| < \delta" /> とし、<InlineMath math="x_n \to a" />、<InlineMath math="y_n \to b" /> となる <InlineMath math="D" /> 内の数列をとる。<InlineMath math="|x_n - y_n| \to |a - b| < \delta" /> であるから、十分大きい <InlineMath math="n" /> で <InlineMath math="|x_n - y_n| < \delta" /> となり、<InlineMath math="|f(x_n) - f(y_n)| < \varepsilon/2" /> である。<InlineMath math="n \to \infty" /> とすれば</p>
                <BlockMath math="|\tilde{f}(a) - \tilde{f}(b)| \le \varepsilon/2 < \varepsilon" />
                <p className="mt-2">を得る。よって <InlineMath math="\tilde{f}" /> は一様連続であり、特に連続である。</p>
                <p className="mt-2"><b>一意性</b>：<InlineMath math="g" /> を <InlineMath math="f" /> の <InlineMath math="I" /> 上の連続な延長とすると、<InlineMath math="a \in I" /> と <InlineMath math="x_n \to a" />（<InlineMath math="x_n \in D" />）に対して <InlineMath math="g(a) = \lim g(x_n) = \lim f(x_n) = \tilde{f}(a)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 5.3-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.3-1 (連続延長の例)">
                <p><InlineMath math="f(x) = x\sin(1/x)" /> を <InlineMath math="D = (0, 1]" /> 上で考える。<InlineMath math="f(0) = 0" /> とおいた関数は <InlineMath math="[0, 1]" /> 上で連続であるから（Example 5.2-1）、ハイネ＝カントールの定理により一様連続であり、その <InlineMath math="(0, 1]" /> への制限も一様連続である。Theorem 5.3-1 により、<InlineMath math="f" /> は <InlineMath math="[0, 1]" /> 上の連続関数に一意に延長でき、その延長は <InlineMath math="f(0) = 0" /> で与えられる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-2 (延長できない例)">
                <p><InlineMath math="f(x) = \sin(1/x)" /> と <InlineMath math="f(x) = 1/x" /> は <InlineMath math="(0, 1)" /> 上で連続であるが、一様連続でない（Example 5.1-3、Example 5.1-4）。実際、これらは <InlineMath math="x \to 0" /> で極限をもたない（それぞれ振動、発散する）ため、<InlineMath math="0" /> まで連続に延長することはできない。一様連続性は、延長定理の仮定として本質的である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完備化への応用</h2>

            <p>
                上に示した延長定理は、「有理数から実数を構成する」という数学の根本に直接結びついています。Chapter 1 の §1.3 でコーシー列の同値類を用いて有理数 <InlineMath math="\mathbb{Q}" /> の完備化として実数 <InlineMath math="\mathbb{R}" /> を構成しました。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (稠密な部分集合上での一致)">
                <p><InlineMath math="I" /> 上の連続関数 <InlineMath math="g, h" /> が、<InlineMath math="I" /> の稠密な部分集合 <InlineMath math="D" /> 上で <InlineMath math="g = h" /> ならば、<InlineMath math="I" /> 上で <InlineMath math="g = h" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \in I" /> とする。<InlineMath math="D" /> は稠密であるから、<InlineMath math="a" /> に収束する <InlineMath math="D" /> 内の数列 <InlineMath math="\{x_n\}" /> がとれる。<InlineMath math="g, h" /> は連続であるから、<InlineMath math="g(a) = \lim g(x_n) = \lim h(x_n) = h(a)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 5.3-1 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 5.3-3 (有理数上の指数関数の延長)">
                <p><InlineMath math="f(q) = 2^q" /> (<InlineMath math="q \in \mathbb{Q} \cap [0, 1]" />) は一様連続である。<InlineMath math="p < q" /> のとき</p>
                <BlockMath math="0 \le 2^q - 2^p = 2^p(2^{q-p} - 1) \le 2(2^{q-p} - 1)" />
                <p className="mt-2"><InlineMath math="2^{1/m} \to 1" /> であるから、<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="2(2^{1/m} - 1) < \varepsilon" /> となる <InlineMath math="m" /> がとれる。<InlineMath math="\delta = 1/m" /> とおくと、<InlineMath math="|q - p| < \delta" /> のとき <InlineMath math="|2^q - 2^p| < \varepsilon" /> となる。したがって Theorem 5.3-1 により、<InlineMath math="f" /> は <InlineMath math="[0, 1]" /> 上の連続関数 <InlineMath math="2^x" /> に一意に延長される。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「一様連続性と『完備化』の深い結びつき」について補足しておきます。
            </p>

            <ContentBox type="remark" title="一様連続性と「完備化」の深い結びつき">
                <p>
                    我々は普段、実数上の指数関数 <InlineMath math="a^x" /> などを当たり前のように扱っていますが、本来その定義は有理数 <InlineMath math="x = p/q" /> における <InlineMath math="a^{p/q} = \sqrt[q]{a^p}" /> という代数的な計算からスタートします。では、<InlineMath math="a^{\pi}" /> や <InlineMath math="a^{\sqrt{2}}" /> のような無理数を指数とする累乗はどのように定義されるのでしょうか。
                </p>
                <p className="mt-4">
                    実はここにも「一様連続な関数の延長」が隠れています。
                    有理数の集合 <InlineMath math="\mathbb{Q}" /> （稠密な部分集合）の上で定義された関数 <InlineMath math="f(x) = a^x \,\, (x \in \mathbb{Q})" /> が、任意の有界な閉区間上で「一様連続」になることを証明し、その後、先の定理（Theorem 5.3-1）を用いてその関数を一意になめらかに（連続性を保ったまま）実数全体へと「延長」します。それが、無理数を指数とする指数の厳密な定義なのです。
                </p>
                <p className="mt-4">
                    「一様連続な関数は完備化（限界の先の世界）へと自然に拡張できる」という原理は、解析学および関数解析の至る所（例えばルベーグ積分の構成やヒルベルト空間への拡張）で繰り返し現れる、極めて普遍的で強力なツールになります。
                </p>
            </ContentBox>

            <p>
                これで、一様連続性のもたらす大域的な恩恵を見てきました。最後に、一様連続よりもさらに強い制約でありつつ、扱いが非常に簡単である「リプシッツ連続」という概念を次節で導入し、Chapter 5 を締めくくります。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>一様連続な関数は「コーシー列をコーシー列に写す」という特権的な性質を持つ。</li>
                    <li>この性質により、稠密な部分集合上の一様連続関数は、全体へと一意に連続延長することが可能になる。</li>
                    <li>これは、有理数から実数への自然な拡張（指数関数などを無理数に拡張する際）の数学的基盤となる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
