import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TranscendenceDegree() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、超越基底の濃度が拡大だけで決まることを示しました。この数は、代数拡大からどれだけ離れているかを測る量です。代数拡大ならば <InlineMath math="0" />、有理関数体 <InlineMath math="F(x_1, \ldots, x_n)" /> ならば <InlineMath math="n" /> になります。</p>

            <p className="leading-relaxed">幾何学では、この数が図形の次元にあたります。曲線の上の関数の体は超越次数 <InlineMath math="1" />、曲面ならば <InlineMath math="2" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">超越次数</h2>

            <ContentBox type="definition" title="Definition 1.3-1 (超越次数)">
                <p><InlineMath math="K/F" /> の超越基底の濃度を <InlineMath math="K/F" /> の<b>超越次数（transcendence degree）</b>といい、次のように書く。<InlineMath math="\mathrm{tr.deg}_F K" /> とも書く。</p>
                <BlockMath math="\mathrm{trdeg}_F K" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (超越次数の計算)">
                <p>(1) 代数拡大 <InlineMath math="K/F" /> では空集合が超越基底なので、超越次数は <InlineMath math="0" /> である。逆も成り立つ。</p>
                <p className="mt-2">(2) <InlineMath math="F(x_1, \ldots, x_n)/F" /> の超越次数は <InlineMath math="n" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{C}/\mathbb{Q}" /> の超越次数は非可算である。超越基底 <InlineMath math="S" /> が可算なら <InlineMath math="\mathbb{Q}(S)" /> は可算体で、その代数拡大も可算になり、<InlineMath math="\mathbb{C}" /> の非可算性に反する。</p>
            </ContentBox>

            <p className="leading-relaxed">超越次数を求めるのに、超越基底を正確に作る必要はないことが多くあります。独立な元を見つければ下から、代数的に生成する元を見つければ上から、次数を評価できるからです。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (超越次数の評価)">
                <p>(1) <InlineMath math="S \subset K" /> が <InlineMath math="F" /> 上代数的独立ならば、<InlineMath math="S" /> の濃度は <InlineMath math="\mathrm{trdeg}_F K" /> 以下である。</p>
                <p className="mt-2">(2) <InlineMath math="K/F(T)" /> が代数拡大ならば、<InlineMath math="\mathrm{trdeg}_F K" /> は <InlineMath math="T" /> の濃度以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 1.2-1（<InlineMath math="T = K" />）により、<InlineMath math="S" /> を含む超越基底がある。</p>
                <p className="mt-2">(2) Theorem 1.2-1（<InlineMath math="S_0" /> は空集合）により、<InlineMath math="T" /> に含まれる超越基底がある。どちらも Theorem 1.2-2 から結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次元の評価と同じ形なので、計算は線形代数の感覚で進められます。生成元の間に関係式があれば、その分だけ次数は下がります。</p>

            <ContentBox type="example" title="Example 1.3-2 (関係式のある生成元)">
                <p><InlineMath math="K = F(a, b, c)" /> の生成元が <InlineMath math="c^3 = a^2 + b" /> を満たすとする。<InlineMath math="c" /> は <InlineMath math="F(a, b)" /> 上代数的なので、(2) により超越次数は <InlineMath math="2" /> 以下である。<InlineMath math="a, b" /> が独立ならば、(1) により超越次数はちょうど <InlineMath math="2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">塔に関する加法性</h2>

            <p className="leading-relaxed">有限次拡大では、拡大次数は塔に沿って掛け算になりました。超越次数の場合は、次元のように足し算になります。</p>

            <p className="leading-relaxed">下の段の基底と上の段の基底を合わせると、全体の基底になる、というのが証明の中身です。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (超越次数の加法性)">
                <p><InlineMath math="F \subset E \subset K" /> を体の拡大の塔とすると、次が成り立つ。</p>
                <BlockMath math="\mathrm{trdeg}_F K = \mathrm{trdeg}_F E + \mathrm{trdeg}_E K" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> を <InlineMath math="E/F" /> の超越基底、<InlineMath math="T" /> を <InlineMath math="K/E" /> の超越基底とする。<InlineMath math="T" /> は <InlineMath math="E" /> 上独立なので <InlineMath math="E" /> の元を含まず、<InlineMath math="S" /> と <InlineMath math="T" /> は交わらない。</p>
                <p className="mt-2">独立性：<InlineMath math="T" /> は <InlineMath math="E" /> 上、したがって <InlineMath math="F(S)" /> 上独立である。<InlineMath math="S" /> に <InlineMath math="T" /> の元を 1 つずつ加えると、Proposition 1.1-2 により <InlineMath math="S \cup T" /> は <InlineMath math="F" /> 上独立である。</p>
                <p className="mt-2">代数性：<InlineMath math="E" /> は <InlineMath math="F(S)" /> 上代数的なので、<InlineMath math="E(T)" /> は <InlineMath math="F(S \cup T)" /> 上代数的である。<InlineMath math="K" /> は <InlineMath math="E(T)" /> 上代数的なので、Lemma 1.2-1 により <InlineMath math="K" /> は <InlineMath math="F(S \cup T)" /> 上代数的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">加法性を使うと、大きな拡大の超越次数を、扱いやすい中間体で分けて計算できます。中間体が具体的にわかる例で確かめます。</p>

            <ContentBox type="example" title="Example 1.3-3 (塔の分解)">
                <p><InlineMath math="K = F(x, y)" />、<InlineMath math="E = F(x^2 + y^2)" /> とする。<InlineMath math="x^2 + y^2" /> は超越的なので <InlineMath math="\mathrm{trdeg}_F E = 1" /> である。<InlineMath math="y" /> は <InlineMath math="E(x)" /> 上 <InlineMath math="Y^2 + x^2 - (x^2 + y^2)" /> の根で、<InlineMath math="x" /> は <InlineMath math="E" /> 上超越的である（そうでなければ <InlineMath math="K/F" /> の超越次数が <InlineMath math="1" /> 以下になる）。よって <InlineMath math="\mathrm{trdeg}_E K = 1" /> で、<InlineMath math="1 + 1 = 2" /> と合う。</p>
            </ContentBox>

            <p className="leading-relaxed">加法性から、有限生成な拡大の中間体についての性質が従います。中間体がどんなに複雑に定義されていても、有限個の元で生成されるのです。これは自明ではなく、超越次数の議論が必要です。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (中間体の有限生成性)">
                <p><InlineMath math="K/F" /> が有限生成拡大ならば、任意の中間体 <InlineMath math="E" /> も <InlineMath math="F" /> 上有限生成である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> を <InlineMath math="E/F" /> の超越基底、<InlineMath math="T" /> を <InlineMath math="K/E" /> の超越基底とする。これらは有限集合で、<InlineMath math="S \cup T" /> は <InlineMath math="K/F" /> の超越基底である。<InlineMath math="K" /> は <InlineMath math="F(S \cup T)" /> 上有限生成な代数拡大なので、<InlineMath math="d = [K : F(S \cup T)]" /> は有限である。</p>
                <p className="mt-2"><InlineMath math="e_1, \ldots, e_m \in E" /> が <InlineMath math="F(S)" /> 上一次独立なら、<InlineMath math="F(S \cup T)" /> 上でも一次独立である。実際、<InlineMath math="\displaystyle \sum e_i r_i = 0" />（<InlineMath math="r_i \in F(S)(T)" />）の分母を払うと、<InlineMath math="r_i" /> は <InlineMath math="T" /> の <InlineMath math="F(S)" /> 係数の多項式にできる。<InlineMath math="T" /> は <InlineMath math="E" /> 上独立だから、<InlineMath math="T" /> の各単項式の係数は <InlineMath math="0" /> になる。その係数は <InlineMath math="e_i" /> の <InlineMath math="F(S)" /> 係数の一次結合なので、すべての <InlineMath math="r_i" /> の係数が <InlineMath math="0" /> である。</p>
                <p className="mt-2">よって <InlineMath math="[E : F(S)] \leq d" /> で、<InlineMath math="E" /> は <InlineMath math="F(S)" /> にこの基底を添加した体である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果は、有限次拡大の中間体が有限次であることの超越版です。体の場合には成り立ちますが、環の場合には、有限生成な環の部分環が有限生成とは限りません。</p>

            <ContentBox type="remark" title="環の場合との違い">
                <p>有限生成な環の拡大では、中間の環が有限生成になるとは限りません。たとえば <InlineMath math="F[x, y]" /> の中で、<InlineMath math="F" /> と <InlineMath math="x y^k" />（<InlineMath math="k = 0, 1, 2, \ldots" />）が生成する部分環は有限生成でありません。体では割り算ができるために、この現象が起こりません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、超越次数の評価と加法性を示しました。次の節では、超越基底を使って、拡大を純超越的な部分と代数的な部分に分けます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>超越基底の濃度が超越次数 <InlineMath math="\mathrm{trdeg}_F K" /> である。</li>
                    <li>独立な元の個数は超越次数以下、代数的に生成する元の個数は超越次数以上である。</li>
                    <li>超越次数は塔に関して加法的である。</li>
                    <li>有限生成拡大の中間体は有限生成である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
