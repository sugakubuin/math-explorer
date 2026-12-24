import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WeakFormulation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 1 章で、微分できない関数にも、弱微分と境界値を定義しました。この章では、それを使って、楕円型方程式を、テスト関数との積分で表す弱定式化を導きます。古典的な方程式に、テスト関数を掛けて部分積分すると、2 階の微分が 1 階の微分に下がり、解のなめらかさへの要求が弱まります。この弱い形で解を探すと、関数解析の定理が使え、存在がまとめて示せます。</p>

            <p className="leading-relaxed">この節では、<InlineMath math="\Omega \subset \mathbb{R}^n" /> を有界な開集合とし、方程式を、<InlineMath math="\Omega" /> 上の次の形で考えます。ここで、<InlineMath math="a_{ij} = a_{ji}" /> は、一様楕円性 <InlineMath math="\displaystyle \sum a_{ij}\xi_i\xi_j \ge \theta|\xi|^2" />（<InlineMath math="\theta > 0" />）をみたす有界関数です。</p>

            <BlockMath math="Lu = -\sum_{i,j=1}^n\partial_i\bigl(a_{ij}\,\partial_ju\bigr) + \sum_{i=1}^nb_i\,\partial_iu + c\,u" />


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱解の定義</h2>

            <p className="leading-relaxed">最も基本的な例は、ポアソン方程式 <InlineMath math="-\Delta u = f" />（<InlineMath math="u = 0" /> on <InlineMath math="\partial\Omega" />）です。方程式の両辺に、境界で <InlineMath math="0" /> となるテスト関数 <InlineMath math="v" /> を掛けて積分し、グリーンの公式（Proposition 1.6-1）を使うと、境界項が消えて、次の式を得ます。</p>

            <BlockMath math="\int_\Omega\nabla u\cdot\nabla v\,dx = \int_\Omega fv\,dx" />

            <p className="leading-relaxed">左辺は、<InlineMath math="u" /> の 1 階の微分しか含まないので、<InlineMath math="u \in H^1" /> で意味をもちます。これを定義に採用します。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (弱解)">
                <p><InlineMath math="f \in L^2(\Omega)" /> とする。<InlineMath math="H_0^1(\Omega)" /> 上の双線形形式を、次で定める。</p>
                <BlockMath math="\begin{aligned}B[u, v] = \int_\Omega\Bigl(&\sum_{i,j}a_{ij}\,\partial_ju\,\partial_iv \\ &+ \sum_ib_i\,\partial_iu\,v + c\,uv\Bigr)\, dx\end{aligned}" />
                <p><InlineMath math="u \in H_0^1(\Omega)" /> が、境界値問題 <InlineMath math="Lu = f" />（<InlineMath math="\Omega" /> 内）、<InlineMath math="u = 0" />（<InlineMath math="\partial\Omega" /> 上）の<b>弱解</b>であるとは、すべての <InlineMath math="v \in H_0^1(\Omega)" /> について、次が成り立つことをいう。</p>
                <BlockMath math="B[u, v] = (f, v)_{L^2} = \int_\Omega fv\,dx" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (1 次元のポアソン方程式)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -\dfrac{d^2}{dx^2}" />、<InlineMath math="f = 1" /> とする。<InlineMath math="u(x) = \dfrac{x(1 - x)}{2}" /> は、<InlineMath math="u(0) = u(1) = 0" /> をみたし、<InlineMath math="u' = \dfrac{1}{2} - x" /> である。<InlineMath math="v \in H_0^1(0, 1)" /> に対し、<InlineMath math="v(0) = v(1) = 0" /> により、部分積分で次を得る。</p>
                <BlockMath math="\begin{aligned}B[u, v] &= \int_0^1\Bigl(\frac{1}{2} - x\Bigr)v'\,dx \\ &= \Bigl[\Bigl(\frac{1}{2} - x\Bigr)v\Bigr]_0^1 + \int_0^1v\,dx \\ &= \int_0^1v\,dx\end{aligned}" />
                <p>よって、<InlineMath math="u" /> は弱解である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">古典解との関係</h2>

            <p className="leading-relaxed">古典解は弱解であり、逆に、十分なめらかな弱解は古典解です。この 2 つが、弱解の定義の妥当性を保証します。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (古典解と弱解)">
                <p><InlineMath math="a_{ij} \in C^1(\bar{\Omega})" />、<InlineMath math="b_i, c \in C(\bar{\Omega})" />、<InlineMath math="f \in C(\bar{\Omega})" />、<InlineMath math="\partial\Omega" /> は <InlineMath math="C^1" /> 級とする。</p>
                <p>(1) <InlineMath math="u \in C^2(\bar{\Omega})" /> が、<InlineMath math="Lu = f" />（<InlineMath math="\Omega" /> 内）、<InlineMath math="u = 0" />（<InlineMath math="\partial\Omega" /> 上）をみたすならば、<InlineMath math="u \in H_0^1(\Omega)" /> で、弱解である。</p>
                <p>(2) <InlineMath math="u \in H_0^1(\Omega) \cap C^2(\bar{\Omega})" /> が弱解ならば、<InlineMath math="u" /> は古典解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="u \in C^2(\bar{\Omega}) \subset H^1(\Omega)" /> で、<InlineMath math="Tu = u|_{\partial\Omega} = 0" /> なので、Theorem 1.6-2 により <InlineMath math="u \in H_0^1(\Omega)" /> である。<InlineMath math="v \in H_0^1(\Omega)" /> に対し、<InlineMath math="Lu = f" /> に <InlineMath math="v" /> を掛けて積分し、グリーンの公式（Proposition 1.6-1）を <InlineMath math="a_{ij}\partial_ju \in C^1(\bar{\Omega}) \subset H^1" /> と <InlineMath math="v" /> に使うと、<InlineMath math="Tv = 0" /> により境界項が消えて、<InlineMath math="B[u, v] = (f, v)" /> を得る。</p>
                <p>(2) 弱解の式で、<InlineMath math="v \in C_c^\infty(\Omega)" /> とし、<InlineMath math="u \in C^2" /> なので部分積分すると、<InlineMath math="\displaystyle \int(Lu - f)v\,dx = 0" /> である。<InlineMath math="v" /> は任意なので、基本補題（Lemma 1.1-1）により <InlineMath math="Lu = f" /> がほとんどすべての点で成り立ち、連続性から、すべての点で成り立つ。境界条件は、<InlineMath math="u \in H_0^1 \cap C(\bar{\Omega})" /> から、<InlineMath math="Tu = u|_{\partial\Omega} = 0" /> である（Theorem 1.6-2）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">弱解は、古典解より広い概念です。次の例は、方程式の右辺が不連続なために、古典解が存在せず、弱解だけが存在する場合です。</p>

            <ContentBox type="example" title="Example 2.1-2 (古典解が存在しない例)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="-u'' = f" />、<InlineMath math="f = \mathbf{1}_{(1/2, 1)}" /> とする。<InlineMath math="f" /> は <InlineMath math="x = 1/2" /> で不連続なので、<InlineMath math="u \in C^2" /> の解は存在しない。弱解は、区間ごとに方程式を解いて、<InlineMath math="x = 1/2" /> で <InlineMath math="u" /> と <InlineMath math="u'" /> をつなぐと、次で与えられる。</p>
                <BlockMath math="u(x) = \begin{cases}\dfrac{x}{8} & (0 \le x \le \dfrac{1}{2}) \\ -\dfrac{x^2}{2} + \dfrac{5x}{8} - \dfrac{1}{8} & (\dfrac{1}{2} \le x \le 1)\end{cases}" />
                <p>実際、<InlineMath math="u(0) = u(1) = 0" />、<InlineMath math="u(1/2) = 1/16" />、<InlineMath math="u'(1/2) = 1/8" /> が両側で一致し、<InlineMath math="u \in C^1" /> で、<InlineMath math="u''" /> は <InlineMath math="x = 1/2" /> で <InlineMath math="0" /> から <InlineMath math="-1" /> に跳ぶ。<InlineMath math="v \in H_0^1" /> に対し、区間ごとの部分積分で、<InlineMath math="\displaystyle \int u'v' = \dfrac{1}{8}v\bigl(\tfrac{1}{2}\bigr) - \dfrac{1}{8}v\bigl(\tfrac{1}{2}\bigr) + \int_{1/2}^1v = \int fv" /> が成り立つ。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">境界条件の取り扱い</h2>

            <p className="leading-relaxed">ディリクレ条件 <InlineMath math="u = 0" /> は、解の属する空間 <InlineMath math="H_0^1" /> に組み込まれました（本質的境界条件）。一方、ノイマン条件 <InlineMath math="\partial_\nu u = 0" /> は、空間の制限ではなく、テスト関数の範囲を <InlineMath math="H^1" /> 全体に広げることで、弱形式に自然に含まれます（自然境界条件）。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (ノイマン問題の弱形式)">
                <p><InlineMath math="\Omega" /> を有界で <InlineMath math="C^1" /> 級の境界をもつ開集合とし、<InlineMath math="f \in C(\bar{\Omega})" /> とする。<InlineMath math="u \in C^2(\bar{\Omega})" /> が、<InlineMath math="-\Delta u + u = f" />（<InlineMath math="\Omega" /> 内）、<InlineMath math="\partial_\nu u = 0" />（<InlineMath math="\partial\Omega" /> 上）をみたすならば、すべての <InlineMath math="v \in H^1(\Omega)" /> について、次が成り立つ。</p>
                <BlockMath math="\int_\Omega(\nabla u\cdot\nabla v + uv)\,dx = \int_\Omega fv\,dx" />
                <p>逆に、<InlineMath math="u \in C^2(\bar{\Omega})" /> が、すべての <InlineMath math="v \in H^1(\Omega)" /> でこの式をみたすならば、<InlineMath math="u" /> はこの問題の古典解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>方程式に <InlineMath math="v \in H^1" /> を掛けて積分し、グリーンの公式を使うと、<InlineMath math="\displaystyle -\displaystyle \int\Delta u\,v = \int\nabla u\cdot\nabla v - \int_{\partial\Omega}\partial_\nu u\,Tv\,dS" /> で、境界項は <InlineMath math="\partial_\nu u = 0" /> により消える。逆に、成り立つとすると、<InlineMath math="v \in C_c^\infty" /> では、<InlineMath math="-\Delta u + u = f" /> が従う。次に、<InlineMath math="v \in C^1(\bar{\Omega})" /> を任意にとると、同じ部分積分で、<InlineMath math="\displaystyle \int_{\partial\Omega}\partial_\nu u\,v\,dS = 0" /> が残る。<InlineMath math="C^1(\bar{\Omega})" /> の関数の境界値は、境界上の連続関数全体を含むので、<InlineMath math="\partial_\nu u = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、境界条件の違いを確かめます。</p>

            <ContentBox type="example" title="Example 2.1-3 (1 次元のノイマン問題)">
                <p><InlineMath math="\Omega = (0, 1)" /> で、<InlineMath math="-u'' + u = f" />、<InlineMath math="u'(0) = u'(1) = 0" /> とする。弱形式は、すべての <InlineMath math="v \in H^1(0, 1)" />（端点で <InlineMath math="0" /> とは限らない）について、<InlineMath math="\displaystyle \int_0^1(u'v' + uv) = \int_0^1fv" /> である。<InlineMath math="f(x) = (1 + \pi^2)\cos\pi x" /> のとき、<InlineMath math="u(x) = \cos\pi x" /> は、<InlineMath math="u' = -\pi\sin\pi x" /> が両端で <InlineMath math="0" /> で、<InlineMath math="-u'' + u = (\pi^2 + 1)\cos\pi x" /> をみたす。部分積分で、<InlineMath math="\displaystyle \int u'v' = \bigl[u'v\bigr]_0^1 - \int u''v = -\int u''v" /> となり、境界項は <InlineMath math="u'" /> が <InlineMath math="0" /> なので現れず、弱形式が成り立つ。一方、ディリクレ条件では、<InlineMath math="v(0) = v(1) = 0" /> のテスト関数だけを使うので、<InlineMath math="u'" /> の値が決まらない。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでは、境界で 0 になる解だけを扱ってきました。境界値が 0 でない場合の扱い方を、補足として述べます。</p>

            <ContentBox type="remark" title="非斉次の境界値と変分形式">
                <p>非斉次のディリクレ条件 <InlineMath math="u = g" />（<InlineMath math="\partial\Omega" /> 上）は、<InlineMath math="Tw = g" /> をみたす <InlineMath math="w \in H^1(\Omega)" /> を 1 つとって、<InlineMath math="u = w + u_0" />（<InlineMath math="u_0 \in H_0^1" />）と分ければ、<InlineMath math="u_0" /> についての斉次問題 <InlineMath math="B[u_0, v] = (f, v) - B[w, v]" /> に帰着します。したがって、斉次の場合を調べれば十分です。</p>
                <p><InlineMath math="a_{ij}" /> が対称で、<InlineMath math="b_i = 0" /> のとき、弱形式は、エネルギー <InlineMath math="\displaystyle J[v] = \frac{1}{2}B[v, v] - (f, v)" /> の最小化問題の、オイラー＝ラグランジュ方程式です。この見方（ディリクレの原理）は、次の節と第 5 章で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、楕円型方程式の弱定式化と、弱解の定義を導入しました。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>方程式にテスト関数を掛けて部分積分すると、<InlineMath math="B[u, v] = (f, v)" /> という弱形式が得られる。<InlineMath math="u \in H_0^1" /> がこれをみたせば弱解である（Definition 2.1-1）。</li>
                    <li>古典解は弱解で、<InlineMath math="C^2(\bar{\Omega})" /> の弱解は古典解である（Proposition 2.1-1）。右辺が不連続な場合は、弱解だけが存在する（Example 2.1-2）。</li>
                    <li>ディリクレ条件は空間に組み込まれ（本質的）、ノイマン条件は弱形式に自然に含まれる（Proposition 2.1-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
