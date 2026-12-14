import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_14_1_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">多項式環 <InlineMath math="K[x_1, \ldots, x_n]" /> には、変数の番号を入れ替える操作が自然に作用します。この節では、どの入れ替えでも変わらない多項式を調べます。そのような多項式は、方程式の根と係数の関係をはじめ、代数のいろいろな場面に現れます。</p>

            <p className="leading-relaxed">前の節の対称代数の言葉では、次のようになります。置換は <InlineMath math="V" /> の基底を並べ替える線形写像であり、関手性によって <InlineMath math="S(V)" /> の代数自己同型を引き起こします。したがって、置換で不変な元の全体は、<InlineMath math="S(V)" /> の部分代数をつくります。この部分代数の構造を完全に決定するのが、この節の目標です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対称多項式と基本対称式</h2>

            <p className="leading-relaxed">置換 <InlineMath math="\sigma \in S_n" /> に対し、<InlineMath math="x_i \mapsto x_{\sigma(i)}" /> で定まる代数自己同型を <InlineMath math="f \mapsto \sigma f" /> と書きます。多項式環の普遍性により、このような自己同型はただ一つ存在します。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (対称多項式と基本対称式)">
                <p><InlineMath math="f \in K[x_1, \ldots, x_n]" /> がすべての <InlineMath math="\sigma \in S_n" /> について <InlineMath math="\sigma f = f" /> を満たすとき、<InlineMath math="f" /> を<b>対称多項式</b>（symmetric polynomial）または対称式という。その全体を <InlineMath math="K[x_1, \ldots, x_n]^{S_n}" /> と書く。また <InlineMath math="k = 1, \ldots, n" /> に対し</p>
                <BlockMath math="s_k = \sum_{i_1 < \cdots < i_k} x_{i_1} \cdots x_{i_k}" />
                <p className="mt-2">を <InlineMath math="k" /> 次の<b>基本対称式</b>（elementary symmetric polynomial）という。<InlineMath math="e_k" />、<InlineMath math="\sigma_k" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (3変数の基本対称式)">
                <p><InlineMath math="n = 3" /> のとき</p>
                <BlockMath math="\begin{aligned} s_1 &= x_1 + x_2 + x_3, \\ s_2 &= x_1 x_2 + x_1 x_3 + x_2 x_3, \\ s_3 &= x_1 x_2 x_3 \end{aligned}" />
                <p className="mt-2">である。一方 <InlineMath math="x_1^2 x_2 + x_2^2 x_3 + x_3^2 x_1" /> は、巡回置換では不変だが、互換 <InlineMath math="(1\,2)" /> で別の式になるので対称式ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">基本対称式がまず大切なのは、根と係数の関係に現れるからです。<InlineMath math="x_1, \ldots, x_n" /> を根にもつ多項式を展開すると、係数はすべて基本対称式になります。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (根と係数の関係)">
                <p>変数 <InlineMath math="t" /> の多項式として次が成り立つ。</p>
                <BlockMath math="\prod_{i=1}^{n} (t - x_i) = t^n + \sum_{k=1}^{n} (-1)^k s_k t^{n-k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺を展開すると、<InlineMath math="n" /> 個の因子のうち <InlineMath math="k" /> 個から <InlineMath math="-x_i" /> を、残りから <InlineMath math="t" /> を選んだ項の和になる。<InlineMath math="t^{n-k}" /> の係数は、<InlineMath math="k" /> 個の添字の選び方すべてにわたる和 <InlineMath math="(-1)^k s_k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対称式の基本定理</h2>

            <p className="leading-relaxed">では、基本対称式以外の対称式はどうでしょうか。実は、すべて基本対称式の多項式として書けます。証明には、単項式の大小を決める<b>辞書式順序</b>（lexicographic order）を使います。指数の組 <InlineMath math="\alpha, \beta \in \mathbb{Z}_{\geq 0}^n" /> を比べて、最初に異なる成分で <InlineMath math="\alpha_i" /> が大きいとき <InlineMath math="x^\alpha" /> のほうが大きいと定めます。<InlineMath math="0" /> でない多項式 <InlineMath math="f" /> に現れる単項式のうち最大のものを、<InlineMath math="f" /> の先頭単項式と呼び、<InlineMath math="\mathrm{LM}(f)" /> と書きます。</p>

            <ContentBox type="lemma" title="Lemma 1.3-1 (先頭単項式の積)">
                <p><InlineMath math="0" /> でない <InlineMath math="f, g \in K[x_1, \ldots, x_n]" /> について、次が成り立つ。</p>
                <BlockMath math="\mathrm{LM}(fg) = \mathrm{LM}(f) \, \mathrm{LM}(g)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha" /> が <InlineMath math="\alpha'" /> 以上、<InlineMath math="\beta" /> が <InlineMath math="\beta'" /> 以上ならば、<InlineMath math="\alpha + \beta" /> は <InlineMath math="\alpha' + \beta'" /> 以上であり、等しいのは <InlineMath math="\alpha = \alpha'" /> かつ <InlineMath math="\beta = \beta'" /> のときに限る。これは最初に異なる成分を比べれば分かる。</p>
                <p className="mt-2">したがって <InlineMath math="fg" /> の単項式のうち、指数が <InlineMath math="\mathrm{LM}(f)" /> と <InlineMath math="\mathrm{LM}(g)" /> の指数の和になる項は一組の積からだけ現れ、ほかの項はすべてそれより小さい。その係数は、二つの <InlineMath math="0" /> でない係数の積なので <InlineMath math="0" /> でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">基本対称式 <InlineMath math="s_k" /> の先頭単項式は <InlineMath math="x_1 x_2 \cdots x_k" /> です。補題を使うと、<InlineMath math="s_1^{d_1} s_2^{d_2} \cdots s_n^{d_n}" /> の先頭単項式の指数は、<InlineMath math="(d_1 + \cdots + d_n, \; d_2 + \cdots + d_n, \; \ldots, \; d_n)" /> になります。この観察が証明の鍵です。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (対称式の基本定理)">
                <p>任意の対称多項式 <InlineMath math="f \in K[x_1, \ldots, x_n]^{S_n}" /> に対し、</p>
                <BlockMath math="f = P(s_1, s_2, \ldots, s_n)" />
                <p className="mt-2">を満たす多項式 <InlineMath math="P \in K[y_1, \ldots, y_n]" /> がただ一つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>存在</b>：<InlineMath math="f \neq 0" /> とし、<InlineMath math="\mathrm{LM}(f) = x^\alpha" />、その係数を <InlineMath math="c" /> とする。<InlineMath math="f" /> は対称なので、<InlineMath math="x^\alpha" /> の指数を並べ替えた単項式もすべて現れる。<InlineMath math="x^\alpha" /> はその中で最大だから <InlineMath math="\alpha_1 \geq \alpha_2 \geq \cdots \geq \alpha_n" /> である。</p>
                <p className="mt-2">そこで <InlineMath math="d_i = \alpha_i - \alpha_{i+1}" />（<InlineMath math="i < n" />）、<InlineMath math="d_n = \alpha_n" /> とおくと、<InlineMath math="c \, s_1^{d_1} \cdots s_n^{d_n}" /> の先頭の項は <InlineMath math="c x^\alpha" /> である。差 <InlineMath math="f - c \, s_1^{d_1} \cdots s_n^{d_n}" /> は対称で、<InlineMath math="0" /> でなければ先頭単項式は <InlineMath math="x^\alpha" /> より小さい。</p>
                <p className="mt-2">現れる先頭指数は成分が減少順で、第1成分は最初の <InlineMath math="\alpha_1" /> 以下だから、有限個しかない。よってこの操作は有限回で <InlineMath math="0" /> に達し、<InlineMath math="f" /> は <InlineMath math="s_1, \ldots, s_n" /> の多項式になる。</p>
                <p className="mt-2"><b>一意性</b>：<InlineMath math="P \neq 0" /> なら <InlineMath math="P(s_1, \ldots, s_n) \neq 0" /> を示せばよい。<InlineMath math="P" /> の異なる単項式 <InlineMath math="y^d" /> に対し、<InlineMath math="s^d" /> の先頭指数は互いに異なる。部分和から <InlineMath math="d" /> が復元できるからである。そのうち最大の先頭単項式は他の項と打ち消し合わないので、和は <InlineMath math="0" /> でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は、対称式のなす代数が、また多項式環と同型になることを意味します。</p>

            <BlockMath math="K[x_1, \ldots, x_n]^{S_n} = K[s_1, \ldots, s_n]" />

            <p className="leading-relaxed">証明は、そのまま計算の手順になっています。実際の例で、先頭の項を順に消してみましょう。</p>

            <ContentBox type="example" title="Example 1.3-2 (対称式を基本対称式で表す)">
                <p><InlineMath math="n = 3" /> で、<InlineMath math="\displaystyle f = \sum_{i \neq j} x_i^2 x_j" /> を考える。先頭単項式は <InlineMath math="x_1^2 x_2" /> なので <InlineMath math="d = (1, 1, 0)" /> である。展開すると</p>
                <BlockMath math="s_1 s_2 = f + 3 x_1 x_2 x_3" />
                <p className="mt-2">となるから</p>
                <BlockMath math="f = s_1 s_2 - 3 s_3" />
                <p className="mt-2">を得る。同じ手順で、べき和は次のように表される。</p>
                <BlockMath math="\begin{aligned} x_1^2 + x_2^2 + x_3^2 &= s_1^2 - 2 s_2, \\ x_1^3 + x_2^3 + x_3^3 &= s_1^3 - 3 s_1 s_2 + 3 s_3 \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">基本定理の応用として、根を知らなくても、根の対称式の値は係数だけから計算できます。たとえば2次方程式 <InlineMath math="t^2 + bt + c = 0" /> の2根 <InlineMath math="\alpha, \beta" /> について、<InlineMath math="(\alpha - \beta)^2 = b^2 - 4c" /> となるのはその典型です。これは判別式（discriminant）にほかなりません。</p>

            <ContentBox type="remark" title="不変式論への入口">
                <p>対称式は、置換群で不変な多項式です。一般に、群が <InlineMath math="V" /> に作用するとき、<InlineMath math="S(V^*)" /> の不変元を調べる分野を不変式論といいます。対称群の場合は不変元の代数がまた多項式環になりましたが、これは特別な性質です。たとえば標数が <InlineMath math="2" /> でない体上の <InlineMath math="2" /> 変数で <InlineMath math="(x, y) \mapsto (-x, -y)" /> という作用を考えると、不変元は <InlineMath math="x^2, xy, y^2" /> で生成され、これらの間には <InlineMath math="x^2 y^2 = (xy)^2" /> という関係が生じます。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでで、対称式の全体がどのような代数かが完全に分かりました。次の節では、可換性を交代性に取り替えると何が起こるかを比べます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対称多項式は、すべての変数の置換で不変な多項式である。</li>
                    <li><InlineMath math="\displaystyle \prod (t - x_i)" /> の係数は、符号を除いて基本対称式 <InlineMath math="s_k" /> である。</li>
                    <li>対称式は <InlineMath math="s_1, \ldots, s_n" /> の多項式としてただ一通りに表される。</li>
                    <li>証明は、辞書式順序の先頭単項式を順に消す手順であり、計算にも使える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
