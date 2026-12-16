import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_2_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>群 <InlineMath math="G" /> の集合 <InlineMath math="X" /> への作用の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g \in G" /> と <InlineMath math="x \in X" /> に <InlineMath math="X" /> の元 <InlineMath math="g \cdot x" /> を対応させる写像で、すべての <InlineMath math="g, h \in G" />、<InlineMath math="x \in X" /> について次をみたすものである（Definition 4.1-3）。ここで <InlineMath math="e" /> は <InlineMath math="G" /> の単位元である。</p>
                        <BlockMath math="e \cdot x = x, \qquad g \cdot (h \cdot x) = (gh) \cdot x" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={2}>
                    <p>有限群 <InlineMath math="G" /> が集合 <InlineMath math="X" /> に作用しているとき、<InlineMath math="x \in X" /> の軌道 <InlineMath math="G \cdot x" /> と固定部分群 <InlineMath math="G_x" /> の定義を述べ、それらの元の個数と <InlineMath math="|G|" /> の関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>軌道と固定部分群は次の集合である（Definition 4.1-4）。</p>
                        <BlockMath math="\begin{aligned} G \cdot x &= \{g \cdot x : g \in G\}, \\ G_x &= \{g \in G : g \cdot x = x\} \end{aligned}" />
                        <p>これらの元の個数について、次が成り立つ（Theorem 4.1-1）。</p>
                        <BlockMath math="|G \cdot x|\,|G_x| = |G|" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={3}>
                    <p>有限群 <InlineMath math="G" /> が有限集合 <InlineMath math="X" /> に作用しているとき、軌道の個数を、各元 <InlineMath math="g" /> の固定点の個数で表す公式（バーンサイドの補題）を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="g" /> の固定点の集合を <InlineMath math="X^g = \{x \in X : g \cdot x = x\}" />、軌道の集合を <InlineMath math="X/G" /> とすると、次が成り立つ（Theorem 4.2-1）。</p>
                        <BlockMath math="|X/G| = \frac{1}{|G|}\sum_{g \in G}|X^g|" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>正三角形の3つの頂点を、3色を使って（使わない色があってもよい）塗り分ける。次の2つの場合に、塗り分けの種類の数を求めよ。</p>
                    <p>(1) 回転で重なるものを同じとみなす場合（回転3個からなる群 <InlineMath math="C_3" />）</p>
                    <p>(2) 回転と裏返しで重なるものを同じとみなす場合（回転3個と裏返し3個からなる群。頂点の置換としては対称群 <InlineMath math="S_3" /> である）</p>
                    <ExerciseSolution>
                        <p>塗り分け全体を <InlineMath math="X" /> とすると、<InlineMath math="|X| = 3^3 = 27" /> である。ある動かし方で動かない塗り分けは、その置換の各サイクル上で同じ色のものなので、サイクルが <InlineMath math="c" /> 個なら <InlineMath math="3^c" /> 個ある。</p>
                        <p className="mt-4">(1) 恒等変換はサイクル3個で <InlineMath math="27" />、<InlineMath math="\pm 120^\circ" /> 回転はどちらもサイクル1個で <InlineMath math="3" /> である。バーンサイドの補題（Theorem 4.2-1）より、次のようになる。</p>
                        <BlockMath math="\frac{1}{3}(27 + 3 + 3) = 11" />
                        <p className="mt-4">(2) さらに裏返し3個が加わる。裏返しは1頂点を固定し他の2頂点を入れ替えるので、サイクル2個で <InlineMath math="9" /> である。よって次のようになる。</p>
                        <BlockMath math="\frac{1}{6}(27 + 3 + 3 + 9 + 9 + 9) = 10" />
                        <p>3色をすべて使う塗り分けは、回転だけでは鏡像の2種類が区別されるが、裏返しを許すと1種類になる。そのため (2) は (1) より1つ少ない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={5}>
                    <p>正五角形の頂点に回転だけで作用する群 <InlineMath math="C_5" /> の巡回指標を求めよ。さらに、5個のビーズを3色で塗ったネックレス（回転で重なるものを同じとみなす）の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>恒等変換の型は <InlineMath math="z_1^5" /> である。<InlineMath math="5" /> は素数なので、<InlineMath math="72^\circ" /> の <InlineMath math="j" /> 倍の回転（<InlineMath math="j = 1, 2, 3, 4" />）はどれも5頂点を1つのサイクルで回し、型は <InlineMath math="z_5" /> である。よって巡回指標は次のとおりである（Definition 4.3-2、Proposition 4.3-1）。</p>
                        <BlockMath math="Z(C_5) = \frac{1}{5}(z_1^5 + 4z_5)" />
                        <p>色が3つのとき、着色の軌道の個数はすべての <InlineMath math="z_k" /> に <InlineMath math="3" /> を代入したものである（Corollary 4.4-1）。</p>
                        <BlockMath math="\frac{1}{5}(3^5 + 4 \cdot 3) = \frac{255}{5} = 51" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={6}>
                    <p>正方形の頂点に反時計回りに <InlineMath math="1, 2, 3, 4" /> と番号をつけ、正方形の対称性の群 <InlineMath math="D_4" />（回転4個と裏返し4個）を頂点の集合に作用させる。頂点 <InlineMath math="1" /> の軌道と固定部分群を求め、軌道の元の個数と固定部分群の元の個数の積が <InlineMath math="|D_4|" /> に等しいことを確かめよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="90^\circ" /> 回転を <InlineMath math="r" /> とすると、<InlineMath math="e, r, r^2, r^3" /> は頂点 <InlineMath math="1" /> を <InlineMath math="1, 2, 3, 4" /> に移す。よって軌道は <InlineMath math="\{1, 2, 3, 4\}" /> で、元は4個である。</p>
                        <p className="mt-4">頂点 <InlineMath math="1" /> を動かさないのは、恒等変換 <InlineMath math="e" /> と、頂点 <InlineMath math="1, 3" /> を通る対角線についての裏返しの2個である。<InlineMath math="e" /> 以外の回転は頂点を動かし、頂点 <InlineMath math="2, 4" /> を通る対角線についての裏返しは <InlineMath math="1" /> と <InlineMath math="3" /> を入れ替え、辺の中点を通る軸についての裏返しは <InlineMath math="1" /> を隣の頂点に移す。よって固定部分群の元は2個である。</p>
                        <p className="mt-4"><InlineMath math="4 \cdot 2 = 8 = |D_4|" /> で、軌道・固定部分群定理（Theorem 4.1-1）と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={7}>
                    <p>正方形の頂点を黒と白で塗り、<InlineMath math="D_4" /> で重なるものを同じとみなす。<InlineMath math="D_4" /> の巡回指標 <InlineMath math="Z(D_4) = \frac{1}{8}(z_1^4 + 2z_4 + 3z_2^2 + 2z_1^2z_2)" /> を用いて、黒2個、白2個の塗り分けの種類の数を求めよ。</p>
                    <ExerciseSolution>
                        <p>ポリアの計数定理（Theorem 4.4-1）より、黒を <InlineMath math="b" />、白を <InlineMath math="w" /> として <InlineMath math="z_k" /> に <InlineMath math="p_k = b^k + w^k" /> を代入すると、在庫が得られる。求める数は、その <InlineMath math="b^2w^2" /> の係数である。各項の <InlineMath math="b^2w^2" /> の係数は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} (b + w)^4 &: \ 6, \\ 2(b^4 + w^4) &: \ 0, \\ 3(b^2 + w^2)^2 &: \ 3 \cdot 2 = 6, \\ 2(b + w)^2(b^2 + w^2) &: \ 2 \cdot 2 = 4 \end{aligned}" />
                        <p>最後の項では、<InlineMath math="(b + w)^2 = b^2 + 2bw + w^2" /> の <InlineMath math="b^2" /> と <InlineMath math="w^2" /> の項だけが <InlineMath math="b^2w^2" /> に寄与する。よって種類の数は <InlineMath math="(6 + 0 + 6 + 4)/8 = 2" /> である。実際、黒が隣り合うものと、対角にあるものの2種類である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>有限群 <InlineMath math="G" /> が集合 <InlineMath math="X" /> に作用しているとする。<InlineMath math="x, y \in X" /> が同じ軌道に属するならば、<InlineMath math="|G_x| = |G_y|" /> であることを示せ。ただし、各 <InlineMath math="x" /> で <InlineMath math="|G \cdot x|\,|G_x| = |G|" /> が成り立つことは用いてよい。（Theorem 4.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y \in G \cdot x" /> なので、<InlineMath math="y = g \cdot x" /> となる <InlineMath math="g \in G" /> がある。まず <InlineMath math="G \cdot y = G \cdot x" /> を示す。</p>
                        <p className="mt-4">任意の <InlineMath math="h \in G" /> について、作用の定義（Definition 4.1-3）より <InlineMath math="h \cdot y = h \cdot (g \cdot x) = (hg) \cdot x \in G \cdot x" /> である。よって <InlineMath math="G \cdot y \subset G \cdot x" /> である。また、<InlineMath math="g^{-1} \cdot y = g^{-1} \cdot (g \cdot x) = e \cdot x = x" /> なので、<InlineMath math="x \in G \cdot y" /> であり、同じ議論で <InlineMath math="G \cdot x \subset G \cdot y" /> である。</p>
                        <p className="mt-4">よって <InlineMath math="|G \cdot x| = |G \cdot y|" /> で、軌道・固定部分群定理より次を得る。</p>
                        <BlockMath math="|G_x| = \frac{|G|}{|G \cdot x|} = \frac{|G|}{|G \cdot y|} = |G_y|" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={9}>
                    <p>長さ <InlineMath math="n" />、<InlineMath math="k" /> 色のネックレス（回転で重なるものを同じとみなす）の個数が <InlineMath math="\displaystyle N(n, k) = \frac{1}{n}\sum_{d \mid n}\phi(d)\,k^{n/d}" /> で与えられることを用いて、素数 <InlineMath math="p" /> に対して次を示せ。（Theorem 4.5-1）</p>
                    <BlockMath math="N(p, k) = k + \frac{k^p - k}{p}" />
                    <ExerciseSolution>
                        <p><InlineMath math="p" /> の正の約数は <InlineMath math="1" /> と <InlineMath math="p" /> だけである。<InlineMath math="\phi(1) = 1" /> で、<InlineMath math="1, \ldots, p" /> のうち <InlineMath math="p" /> と互いに素でないのは <InlineMath math="p" /> だけなので <InlineMath math="\phi(p) = p - 1" /> である。よって次を得る。</p>
                        <BlockMath math="\begin{aligned} N(p, k) &= \frac{1}{p}\bigl(k^p + (p - 1)k\bigr) \\ &= \frac{pk + k^p - k}{p} \\ &= k + \frac{k^p - k}{p} \end{aligned}" />
                        <p>右辺の <InlineMath math="k" /> は1色だけのネックレス、残りは2色以上を使うネックレスの個数にあたる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="4" number={10}>
                    <p>有限群 <InlineMath math="G" /> が有限集合 <InlineMath math="X" /> に作用し、単位元 <InlineMath math="e" /> 以外のどの <InlineMath math="g \in G" /> も <InlineMath math="X" /> の元を1つも固定しないとする。このとき、<InlineMath math="|X|" /> は <InlineMath math="|G|" /> で割り切れることを示せ。</p>
                    <ExerciseSolution>
                        <p>作用の定義より <InlineMath math="e \cdot x = x" /> なので、<InlineMath math="X^e = X" /> である。仮定より、<InlineMath math="g \ne e" /> では <InlineMath math="X^g = \emptyset" /> である。バーンサイドの補題（Theorem 4.2-1）より、次を得る。</p>
                        <BlockMath math="|X/G| = \frac{1}{|G|}\bigl(|X| + 0\bigr) = \frac{|X|}{|G|}" />
                        <p>左辺は軌道の個数なので整数である。よって <InlineMath math="|X|" /> は <InlineMath math="|G|" /> で割り切れる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
