import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_8_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>単項式順序を固定する。イデアル <InlineMath math="I \subset K[x_1, \ldots, x_n]" /> のグレブナー基底の定義を述べよ。（Definition 2.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I" /> の有限部分集合 <InlineMath math="G = \{g_1, \ldots, g_t\} \subset I" /> が <InlineMath math="I" /> のグレブナー基底であるとは、次が成り立つことである。</p>
                        <BlockMath math="\langle \mathrm{LT}(g_1), \ldots, \mathrm{LT}(g_t) \rangle = \langle \mathrm{LT}(I) \rangle" />
                        <p>ここで、<InlineMath math="\langle \mathrm{LT}(I) \rangle" /> は、<InlineMath math="I" /> の 0 でない元の先頭項で生成されるイデアルである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>辞書式順序 <InlineMath math="x > y" /> で、<InlineMath math="f = x^2 y - 1" />、<InlineMath math="g = xy^2 - x" /> の S 多項式 <InlineMath math="S(f, g)" /> を求めよ。（Definition 2.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{LT}(f) = x^2 y" />、<InlineMath math="\mathrm{LT}(g) = xy^2" /> で、先頭単項式の最小公倍単項式は <InlineMath math="x^2 y^2" /> である。したがって、次を得る。</p>
                        <BlockMath math="\begin{aligned} S(f, g) &= y f - x g \\ &= (x^2 y^2 - y) - (x^2 y^2 - x^2) \\ &= x^2 - y \end{aligned}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>辞書式順序 <InlineMath math="x > y > z" /> で、<InlineMath math="\{x^2 + z,\; y^3 - z\}" /> は、これらが生成するイデアルのグレブナー基底であるか。理由とともに答えよ。（Proposition 2.2-1）</p>
                    <ExerciseSolution>
                        <p>先頭単項式は <InlineMath math="x^2" /> と <InlineMath math="y^3" /> で、共通の変数をもたない（互いに素である）。互いに素な先頭単項式をもつ 2 つの多項式の S 多項式は、その 2 つで割った余りが 0 になる（Proposition 2.2-1）。</p>
                        <p>したがって、ブッフベルガーの判定法（Theorem 2.2-1）により、<InlineMath math="\{x^2 + z,\; y^3 - z\}" /> はグレブナー基底である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p>辞書式順序 <InlineMath math="x > y" /> で、<InlineMath math="I = \langle x^2 - y,\; xy - 1 \rangle \subset \mathbb{Q}[x, y]" /> のグレブナー基底を、ブッフベルガーのアルゴリズムで求めよ。（Definition 2.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = x^2 - y" />、<InlineMath math="g = xy - 1" /> とおく。先頭単項式は <InlineMath math="x^2" /> と <InlineMath math="xy" /> で、最小公倍単項式は <InlineMath math="x^2 y" /> である。</p>
                        <BlockMath math="\begin{aligned} S(f, g) &= y f - x g \\ &= (x^2 y - y^2) - (x^2 y - x) \\ &= x - y^2 \end{aligned}" />
                        <p>先頭単項式 <InlineMath math="x" /> は <InlineMath math="x^2" /> でも <InlineMath math="xy" /> でも割り切れないので、余りは <InlineMath math="x - y^2" /> である。これを <InlineMath math="h" /> として加える。</p>
                        <p>次に、<InlineMath math="S(g, h)" /> を求める。先頭単項式は <InlineMath math="xy" /> と <InlineMath math="x" /> で、最小公倍単項式は <InlineMath math="xy" /> である。</p>
                        <BlockMath math="S(g, h) = g - y h = (xy - 1) - (xy - y^3) = y^3 - 1" />
                        <p>先頭単項式 <InlineMath math="y^3" /> は、<InlineMath math="x^2, xy, x" /> のどれでも割り切れないので、余りは <InlineMath math="y^3 - 1" /> で、これを <InlineMath math="k" /> として加える。</p>
                        <p>残りの組を調べる。<InlineMath math="S(f, h) = f - x h = xy^2 - y" /> で、<InlineMath math="g" /> を使って <InlineMath math="xy^2 - y - y g = 0" /> となる。<InlineMath math="(f, k)" /> と <InlineMath math="(h, k)" /> は、先頭単項式が互いに素なので、余りが 0 である。<InlineMath math="S(g, k) = y^2 g - x k = x - y^2 = h" /> も、余りが 0 である。</p>
                        <p>したがって、<InlineMath math="\{f, g, h, k\}" /> がグレブナー基底である。<InlineMath math="\mathrm{LT}(f) = x^2" /> と <InlineMath math="\mathrm{LT}(g) = xy" /> は、どちらも <InlineMath math="\mathrm{LT}(h) = x" /> で割り切れるので、<InlineMath math="f, g" /> を除いてよい（Proposition 2.3-1）。</p>
                        <BlockMath math="G = \{\,x - y^2,\; y^3 - 1\,\}" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>問題 2.4 と同じイデアル <InlineMath math="I = \langle x^2 - y,\; xy - 1 \rangle" /> について、全次数辞書式順序 <InlineMath math="x > y" /> のもとで、<InlineMath math="G = \{x^2 - y,\; xy - 1,\; y^2 - x\}" /> が <InlineMath math="I" /> のグレブナー基底であることを、ブッフベルガーの判定法で示せ。また、辞書式順序でのグレブナー基底と元の個数を比べよ。（Theorem 2.2-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f = x^2 - y" />、<InlineMath math="g = xy - 1" />、<InlineMath math="h = y^2 - x" /> とおく。全次数辞書式順序では、<InlineMath math="h" /> の先頭項は <InlineMath math="y^2" /> である。</p>
                        <p>まず、<InlineMath math="G \subset I" /> を確かめる。<InlineMath math="S(f, g) = y f - x g = x - y^2 = -h" /> なので、<InlineMath math="h \in I" /> である。</p>
                        <p>次に、3 組の S 多項式を調べる。<InlineMath math="\mathrm{LM}" /> はそれぞれ <InlineMath math="x^2, xy, y^2" /> である。</p>
                        <p><InlineMath math="S(f, g) = -h" /> は <InlineMath math="h" /> で割り切れて、余りは 0 である。</p>
                        <p><InlineMath math="S(g, h)" /> は、最小公倍単項式が <InlineMath math="xy^2" /> で、<InlineMath math="S(g, h) = y g - x h = (xy^2 - y) - (xy^2 - x^2) = x^2 - y = f" /> である。これは <InlineMath math="f" /> そのものなので、余りは 0 である。</p>
                        <p><InlineMath math="S(f, h)" /> は、最小公倍単項式が <InlineMath math="x^2 y^2" /> で、次のとおりである。</p>
                        <BlockMath math="S(f, h) = y^2 f - x^2 h = x^3 - y^3" />
                        <p>先頭項 <InlineMath math="x^3" /> は <InlineMath math="x^2" /> で割り切れる。<InlineMath math="x f = x^3 - xy" /> を引くと、<InlineMath math="xy - y^3" /> となる。<InlineMath math="g" /> を引くと、<InlineMath math="1 - y^3" /> となる。先頭項 <InlineMath math="-y^3" /> は <InlineMath math="y^2" /> で割り切れる。<InlineMath math="1 - y^3 + y h = 1 - xy" /> となる。<InlineMath math="g" /> を加えると 0 となる。</p>
                        <p>すべての S 多項式の余りが 0 なので、<InlineMath math="G" /> は <InlineMath math="I" /> のグレブナー基底である。</p>
                        <p>元の個数は、全次数辞書式順序では 3 個、辞書式順序では 2 個（問題 2.4）である。同じイデアルでも、単項式順序によってグレブナー基底は異なる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>辞書式順序 <InlineMath math="x > y" /> で、<InlineMath math="I = \langle x^2 - y,\; xy - 1 \rangle" /> のグレブナー基底が <InlineMath math="\{x - y^2,\; y^3 - 1\}" /> であることを用いて、<InlineMath math="x^3 - 1" /> と <InlineMath math="x^2 y - 1" /> が <InlineMath math="I" /> に属するかどうかを、それぞれ判定せよ。（Corollary 2.1-1）</p>
                    <ExerciseSolution>
                        <p>グレブナー基底で割った余りが 0 であることは、イデアルに属することと同値である（Corollary 2.1-1）。</p>
                        <p><InlineMath math="x^3 - 1" /> を割る。先頭項 <InlineMath math="x^3" /> は <InlineMath math="x" /> で割り切れる。次のように引いていく。</p>
                        <BlockMath math="\begin{aligned} x^3 - 1 - x^2 (x - y^2) &= x^2 y^2 - 1, \\ x^2 y^2 - 1 - x y^2 (x - y^2) &= x y^4 - 1, \\ x y^4 - 1 - y^4 (x - y^2) &= y^6 - 1, \\ y^6 - 1 - y^3 (y^3 - 1) &= y^3 - 1, \\ y^3 - 1 - (y^3 - 1) &= 0 \end{aligned}" />
                        <p>余りは 0 なので、<InlineMath math="x^3 - 1 \in I" /> である。</p>
                        <p><InlineMath math="x^2 y - 1" /> を割る。同様に、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} x^2 y - 1 - xy (x - y^2) &= x y^3 - 1, \\ x y^3 - 1 - y^3 (x - y^2) &= y^5 - 1, \\ y^5 - 1 - y^2 (y^3 - 1) &= y^2 - 1 \end{aligned}" />
                        <p>残った <InlineMath math="y^2 - 1" /> の先頭単項式 <InlineMath math="y^2" /> は、<InlineMath math="x" /> でも <InlineMath math="y^3" /> でも割り切れない。余りは 0 でないので、<InlineMath math="x^2 y - 1 \notin I" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="I_1 = \langle x^2 - 1,\; xy - x \rangle" /> と <InlineMath math="I_2 = \langle x^2 - 1,\; y - 1 \rangle" /> が、<InlineMath math="\mathbb{Q}[x, y]" /> のイデアルとして等しいことを、辞書式順序 <InlineMath math="x > y" /> での被約グレブナー基底を比べて示せ。（Corollary 2.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="I_2" /> について、先頭単項式 <InlineMath math="x^2" /> と <InlineMath math="y" /> は互いに素なので、<InlineMath math="\{x^2 - 1,\; y - 1\}" /> はグレブナー基底である（Proposition 2.2-1）。どちらもモニックで、各多項式の他の項は、どの先頭単項式でも割り切れない。したがって、これは被約グレブナー基底である。</p>
                        <p><InlineMath math="I_1" /> について、<InlineMath math="f = x^2 - 1" />、<InlineMath math="g = xy - x" /> とおく。次を得る。</p>
                        <BlockMath math="\begin{aligned} S(f, g) &= y f - x g \\ &= (x^2 y - y) - (x^2 y - x^2) \\ &= x^2 - y \end{aligned}" />
                        <p><InlineMath math="f" /> で割ると、<InlineMath math="x^2 - y - f = 1 - y" /> となる。これは、どの先頭単項式でも割り切れないので、余りは <InlineMath math="-(y - 1)" /> である。<InlineMath math="h = y - 1" /> を加える。</p>
                        <p><InlineMath math="g" /> の先頭単項式 <InlineMath math="xy" /> は <InlineMath math="h" /> の先頭単項式 <InlineMath math="y" /> で割り切れる。実際、<InlineMath math="g = x h" /> である。<InlineMath math="\{f, h\}" /> の先頭単項式 <InlineMath math="x^2" /> と <InlineMath math="y" /> は互いに素なので、グレブナー基底である。<InlineMath math="g" /> を除いても、<InlineMath math="I_1 = \langle f, g, h \rangle = \langle f, h \rangle" /> である。</p>
                        <p>したがって、<InlineMath math="I_1" /> の被約グレブナー基底は <InlineMath math="\{x^2 - 1,\; y - 1\}" /> で、<InlineMath math="I_2" /> のものと一致する。被約グレブナー基底は一意なので（Theorem 2.4-1）、<InlineMath math="I_1 = I_2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p><InlineMath math="G" /> を <InlineMath math="I" /> のグレブナー基底とし、<InlineMath math="g \in G" /> の先頭項 <InlineMath math="\mathrm{LT}(g)" /> が <InlineMath math="\langle \mathrm{LT}(h) : h \in G \setminus \{g\} \rangle" /> に属するとする。このとき、<InlineMath math="G \setminus \{g\}" /> も <InlineMath math="I" /> のグレブナー基底であることを証明せよ。（Proposition 2.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G' = G \setminus \{g\}" /> とおく。<InlineMath math="G' \subset G \subset I" /> である。</p>
                        <p><InlineMath math="\langle \mathrm{LT}(G') \rangle = \langle \mathrm{LT}(I) \rangle" /> を示す。<InlineMath math="G' \subset I" /> なので、<InlineMath math="\langle \mathrm{LT}(G') \rangle \subset \langle \mathrm{LT}(I) \rangle" /> である。</p>
                        <p>逆の包含を示す。仮定より、<InlineMath math="\mathrm{LT}(g) \in \langle \mathrm{LT}(G') \rangle" /> である。したがって、<InlineMath math="\langle \mathrm{LT}(G) \rangle" /> の生成元 <InlineMath math="\mathrm{LT}(h)" /> (<InlineMath math="h \in G" />) はすべて <InlineMath math="\langle \mathrm{LT}(G') \rangle" /> に属する。これより、<InlineMath math="\langle \mathrm{LT}(G) \rangle \subset \langle \mathrm{LT}(G') \rangle" /> である。</p>
                        <p><InlineMath math="G" /> がグレブナー基底なので、<InlineMath math="\langle \mathrm{LT}(I) \rangle = \langle \mathrm{LT}(G) \rangle" /> である。したがって、次が成り立つ。</p>
                        <BlockMath math="\langle \mathrm{LT}(I) \rangle = \langle \mathrm{LT}(G) \rangle \subset \langle \mathrm{LT}(G') \rangle \subset \langle \mathrm{LT}(I) \rangle" />
                        <p>すべて等号となり、<InlineMath math="G'" /> は <InlineMath math="I" /> のグレブナー基底である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p><InlineMath math="G = \{g_1, \ldots, g_t\} \subset I" /> について、次の 2 条件が同値であることを証明せよ。</p>
                    <p className="mt-2">(a) <InlineMath math="G" /> は <InlineMath math="I" /> のグレブナー基底である。</p>
                    <p className="mt-2">(b) <InlineMath math="I" /> の 0 でないすべての元 <InlineMath math="f" /> について、<InlineMath math="\mathrm{LM}(f)" /> は、ある <InlineMath math="\mathrm{LM}(g_i)" /> で割り切れる。</p>
                    <p>ただし、単項式イデアルでは、単項式が属することと、生成元のどれかで割り切れることが同値であることを用いてよい。（Lemma 1.3-1）</p>
                    <ExerciseSolution>
                        <p>(a) ならば (b)。<InlineMath math="f \in I" /> は 0 でないとする。<InlineMath math="\mathrm{LT}(f) \in \langle \mathrm{LT}(I) \rangle = \langle \mathrm{LT}(g_1), \ldots, \mathrm{LT}(g_t) \rangle" /> である。右辺は単項式イデアルなので、Lemma 1.3-1 より、<InlineMath math="\mathrm{LT}(f)" /> は、ある <InlineMath math="\mathrm{LT}(g_i)" /> で割り切れる。係数は 0 でない体の元なので、<InlineMath math="\mathrm{LM}(f)" /> は <InlineMath math="\mathrm{LM}(g_i)" /> で割り切れる。</p>
                        <p>(b) ならば (a)。<InlineMath math="g_i \in I" /> なので、<InlineMath math="\langle \mathrm{LT}(g_1), \ldots, \mathrm{LT}(g_t) \rangle \subset \langle \mathrm{LT}(I) \rangle" /> である。</p>
                        <p>逆の包含を示す。<InlineMath math="\langle \mathrm{LT}(I) \rangle" /> は、<InlineMath math="I" /> の 0 でない元 <InlineMath math="f" /> の <InlineMath math="\mathrm{LT}(f)" /> で生成される。(b) より、各 <InlineMath math="\mathrm{LM}(f)" /> はある <InlineMath math="\mathrm{LM}(g_i)" /> の倍数なので、<InlineMath math="\mathrm{LT}(f) = \mathrm{LC}(f) \mathrm{LM}(f)" /> は <InlineMath math="\langle \mathrm{LT}(g_i) \rangle" /> に属する。したがって、<InlineMath math="\langle \mathrm{LT}(I) \rangle \subset \langle \mathrm{LT}(g_1), \ldots, \mathrm{LT}(g_t) \rangle" /> である。</p>
                        <p>2 つの包含が成り立つので、<InlineMath math="G" /> はグレブナー基底である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p><InlineMath math="G" /> を <InlineMath math="I" /> のグレブナー基底とし、<InlineMath math="f, g \in K[x_1, \ldots, x_n]" /> の <InlineMath math="G" /> で割った余りをそれぞれ <InlineMath math="r_f, r_g" /> とする。このとき、<InlineMath math="f - g \in I" /> であることと、<InlineMath math="r_f = r_g" /> であることは同値であることを証明せよ。（Theorem 2.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G = \{g_1, \ldots, g_t\}" /> とおく。割り算により、<InlineMath math="\displaystyle f = \sum_i a_i g_i + r_f" /> と <InlineMath math="\displaystyle g = \sum_i b_i g_i + r_g" /> と書ける。ここで、<InlineMath math="r_f, r_g" /> は <InlineMath math="G" /> に関して簡約されている。</p>
                        <p>(<InlineMath math="\Leftarrow" />) <InlineMath math="r_f = r_g" /> とする。辺々を引くと、次を得る。</p>
                        <BlockMath math="f - g = \sum_i (a_i - b_i) g_i \in I" />
                        <p>(<InlineMath math="\Rightarrow" />) <InlineMath math="f - g \in I" /> とする。<InlineMath math="g_i \in I" /> なので、<InlineMath math="\displaystyle r_f - r_g = (f - g) - \sum_i (a_i - b_i) g_i \in I" /> である。</p>
                        <p><InlineMath math="r_f - r_g \ne 0" /> と仮定する。問題 2.9 の (b) より、<InlineMath math="\mathrm{LM}(r_f - r_g)" /> は、ある <InlineMath math="\mathrm{LM}(g_i)" /> で割り切れる。一方、<InlineMath math="r_f - r_g" /> の項は、<InlineMath math="r_f" /> の項か <InlineMath math="r_g" /> の項のどちらかである。これらは、どの <InlineMath math="\mathrm{LM}(g_i)" /> でも割り切れない。したがって、<InlineMath math="r_f - r_g" /> のどの項も <InlineMath math="\mathrm{LM}(g_i)" /> で割り切れず、矛盾する。</p>
                        <p>よって、<InlineMath math="r_f - r_g = 0" /> で、<InlineMath math="r_f = r_g" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
