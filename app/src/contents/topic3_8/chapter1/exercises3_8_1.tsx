import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_8_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="1" number={1}>
                    <p>群 <InlineMath math="G" /> の集合 <InlineMath math="X" /> への左作用の定義を述べよ。また、<InlineMath math="G" /> を自分自身に <InlineMath math="g \cdot x = xg^{-1}" /> で作用させると左作用になることを確かめよ。</p>
                    <ExerciseSolution>
                        <p>写像 <InlineMath math="G \times X \to X" />、<InlineMath math="(g, x) \mapsto g \cdot x" /> で、すべての <InlineMath math="x" /> について <InlineMath math="e \cdot x = x" />、すべての <InlineMath math="g, h, x" /> について <InlineMath math="(gh) \cdot x = g \cdot (h \cdot x)" /> を満たすものを左作用という（Definition 1.1-1）。</p>
                        <p className="mt-4"><InlineMath math="g \cdot x = xg^{-1}" /> について、<InlineMath math="e \cdot x = xe^{-1} = x" /> である。また <InlineMath math="(gh)^{-1} = h^{-1}g^{-1}" /> より</p>
                        <BlockMath math="\begin{aligned} (gh) \cdot x &= xh^{-1}g^{-1} = (xh^{-1})g^{-1} \\ &= g \cdot (h \cdot x) \end{aligned}" />
                        <p>なので、左作用である。これは右乗法の右作用から Proposition 1.1-1 の対応で得られる左作用である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={2}>
                    <p><InlineMath math="S_4" /> の部分群 <InlineMath math="V = \{e, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}" /> を <InlineMath math="\{1, 2, 3, 4\}" /> に自然に作用させる。点 1 の軌道と固定部分群を求め、<InlineMath math="|V| = |V \cdot 1|\,|V_1|" /> が成り立つことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>4 つの元は 1 をそれぞれ <InlineMath math="1, 2, 3, 4" /> に移すので、軌道は <InlineMath math="V \cdot 1 = \{1, 2, 3, 4\}" /> である（Definition 1.2-1）。1 を固定するのは <InlineMath math="e" /> だけなので、固定部分群は <InlineMath math="V_1 = \{e\}" /> である（Definition 1.3-1）。よって <InlineMath math="|V \cdot 1|\,|V_1| = 4 \times 1 = 4 = |V|" /> であり、Theorem 1.4-1 と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={3}>
                    <p>有限群の類等式を述べよ。また四元数群 <InlineMath math="Q_8 = \{\pm 1, \pm i, \pm j, \pm k\}" />（<InlineMath math="i^2 = j^2 = k^2 = -1" />、<InlineMath math="ij = k = -ji" />、<InlineMath math="jk = i = -kj" />、<InlineMath math="ki = j = -ik" />）の類等式を求めよ。</p>
                    <ExerciseSolution>
                        <p>中心に含まれない共役類の代表元を <InlineMath math="a_1, \ldots, a_k" /> とすると、<InlineMath math="\displaystyle |G| = |Z(G)| + \sum_{i=1}^k [G : C_G(a_i)]" /> が成り立つ（Theorem 1.4-2）。</p>
                        <p className="mt-4"><InlineMath math="-1" /> はすべての元と可換である。<InlineMath math="ij = -ji" /> より <InlineMath math="\pm i" /> は <InlineMath math="j" /> と可換でなく、同様に <InlineMath math="\pm j" />、<InlineMath math="\pm k" /> も中心に入らないので、<InlineMath math="Z(Q_8) = \{\pm 1\}" /> である。<InlineMath math="j^{-1} = -j" /> より</p>
                        <BlockMath math="jij^{-1} = ji(-j) = -jij = -(-k)j = kj = -i" />
                        <p>なので、<InlineMath math="i" /> の共役類は <InlineMath math="\{i, -i\}" /> を含む。<InlineMath math="C_{Q_8}(i) \supset \{\pm 1, \pm i\}" /> で <InlineMath math="j \notin C_{Q_8}(i)" /> なので、<InlineMath math="C_{Q_8}(i) = \{\pm 1, \pm i\}" /> であり、共役類の大きさは <InlineMath math="8/4 = 2" /> である（Corollary 1.4-1）。<InlineMath math="j" />、<InlineMath math="k" /> も同様なので、類等式は</p>
                        <BlockMath math="8 = 2 + 2 + 2 + 2" />
                        <p>である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="1" number={4}>
                    <p>正四面体をそれ自身に重ねる回転全体のなす群 <InlineMath math="T" /> の位数を、頂点への作用と辺への作用の 2 通りで、軌道・固定部分群定理を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p>(1) 頂点への作用：どの頂点も、ある回転で他の任意の頂点に移るので、作用は推移的で軌道の大きさは 4 である。1 つの頂点を保つ回転は、その頂点と向かい合う面の中心を結ぶ軸のまわりの <InlineMath math="0^\circ, 120^\circ, 240^\circ" /> の回転の 3 つである。Theorem 1.4-1 より <InlineMath math="|T| = 4 \times 3 = 12" /> である。</p>
                        <p className="mt-4">(2) 辺への作用：6 本の辺も回転で互いに移り合うので、軌道の大きさは 6 である。1 本の辺を（向きは問わず）それ自身に移す回転は、恒等変換と、その辺の中点と向かい合う辺の中点を結ぶ軸のまわりの <InlineMath math="180^\circ" /> 回転の 2 つである。よって <InlineMath math="|T| = 6 \times 2 = 12" /> となり、(1) と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="S_4" /> における <InlineMath math="(1\,2\,3)" /> と <InlineMath math="(1\,2)(3\,4)" /> の中心化群をそれぞれ求め、共役類の大きさを計算せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\sigma(1\,2\,3)\sigma^{-1} = (\sigma(1)\,\sigma(2)\,\sigma(3))" /> である（2-8 群論I の Proposition 7.1-4）。これが <InlineMath math="(1\,2\,3)" /> に等しいのは、<InlineMath math="(\sigma(1), \sigma(2), \sigma(3))" /> が <InlineMath math="(1, 2, 3)" />、<InlineMath math="(2, 3, 1)" />、<InlineMath math="(3, 1, 2)" /> のいずれかのときで、このとき <InlineMath math="\sigma(4) = 4" /> である。よって</p>
                        <BlockMath math="C_{S_4}((1\,2\,3)) = \{e, (1\,2\,3), (1\,3\,2)\}" />
                        <p>であり、Corollary 1.4-1 より共役類の大きさは <InlineMath math="24/3 = 8" /> である。これは 3-巡回置換の個数 <InlineMath math="4 \times 2 = 8" /> に一致する。</p>
                        <p className="mt-4">同様に <InlineMath math="\sigma(1\,2)(3\,4)\sigma^{-1} = (\sigma(1)\,\sigma(2))(\sigma(3)\,\sigma(4))" /> が <InlineMath math="(1\,2)(3\,4)" /> に等しいのは、<InlineMath math="\sigma" /> が 2 つの組 <InlineMath math="\{1, 2\}" />、<InlineMath math="\{3, 4\}" /> を組ごとに移す（入れ替えてもよい）ときである。組を入れ替えるかどうかで 2 通り、各組の中の並べ方で <InlineMath math="2 \times 2" /> 通りあるので、中心化群は</p>
                        <BlockMath math="\begin{aligned} \{&e, (1\,2), (3\,4), (1\,2)(3\,4), (1\,3)(2\,4), \\ &(1\,4)(2\,3), (1\,3\,2\,4), (1\,4\,2\,3)\} \end{aligned}" />
                        <p>の位数 8 の部分群である。共役類の大きさは <InlineMath math="24/8 = 3" /> で、型 <InlineMath math="(2, 2)" /> の置換の個数 3 に一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={6}>
                    <p>2 元体 <InlineMath math="\mathbb{F}_2" /> 上の <InlineMath math="GL_2(\mathbb{F}_2)" /> は、<InlineMath math="\mathbb{F}_2^2" /> の零でない 3 つのベクトルの集合に行列の積で作用する。この作用が忠実であることを示し、<InlineMath math="GL_2(\mathbb{F}_2) \cong S_3" /> を導け。ただし <InlineMath math="|GL_2(\mathbb{F}_2)| = 6" /> を用いてよい。</p>
                    <ExerciseSolution>
                        <p>零でないベクトルは <InlineMath math="\boldsymbol{e}_1" />、<InlineMath math="\boldsymbol{e}_2" />、<InlineMath math="\boldsymbol{e}_1 + \boldsymbol{e}_2" /> の 3 つである。正則行列 <InlineMath math="A" /> は零でないベクトルを零でないベクトルに移すので、<InlineMath math="A \cdot \boldsymbol{v} = A\boldsymbol{v}" /> はこの 3 元集合 <InlineMath math="Y" /> への作用である。Proposition 1.1-2 より置換表現 <InlineMath math="\rho : GL_2(\mathbb{F}_2) \to S_Y" /> が得られる。</p>
                        <p className="mt-4"><InlineMath math="A \in \ker\rho" /> なら <InlineMath math="A\boldsymbol{e}_1 = \boldsymbol{e}_1" />、<InlineMath math="A\boldsymbol{e}_2 = \boldsymbol{e}_2" /> であり、<InlineMath math="A" /> の列はそれぞれ <InlineMath math="\boldsymbol{e}_1, \boldsymbol{e}_2" /> なので <InlineMath math="A = I" /> である。よって作用は忠実で（Definition 1.1-3）、<InlineMath math="\rho" /> は単射である。<InlineMath math="|GL_2(\mathbb{F}_2)| = 6 = |S_Y|" /> なので <InlineMath math="\rho" /> は全単射であり、<InlineMath math="GL_2(\mathbb{F}_2) \cong S_Y \cong S_3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={7}>
                    <p>位数 125 の群 <InlineMath math="G" /> が 12 個の元からなる集合 <InlineMath math="X" /> に作用している。<InlineMath math="G" /> のすべての元で固定される点が少なくとも 2 個あることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="125 = 5^3" /> なので <InlineMath math="G" /> は 5-群である。Proposition 1.4-1 より <InlineMath math="|X^G| \equiv |X| = 12 \equiv 2 \pmod 5" /> である。<InlineMath math="0 \leq |X^G| \leq 12" /> なので <InlineMath math="|X^G| \in \{2, 7, 12\}" /> であり、とくに <InlineMath math="|X^G| \geq 2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="1" number={8}>
                    <p>正六角形の頂点への二面体群の作用が原始的でないことを、自明でないブロックを与えて示せ。</p>
                    <ExerciseSolution>
                        <p>頂点を順に <InlineMath math="0, 1, \ldots, 5" /> とする。<InlineMath math="B = \{0, 3\}" />（向かい合う頂点の組）をとる。回転と鏡映は向かい合う2頂点を向かい合う2頂点に移す。そのような組は <InlineMath math="\{0,3\}, \{1,4\}, \{2,5\}" /> で、互いに交わらない。</p>
                        <p>よって <InlineMath math="gB = B" /> または <InlineMath math="gB \cap B = \emptyset" /> であり、<InlineMath math="B" /> は自明でないブロックである（Definition 1.5-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="1" number={9}>
                    <p>有限群 <InlineMath math="G" /> が指数 <InlineMath math="n" />（<InlineMath math="n \geq 2" />）の部分群 <InlineMath math="H" /> をもち、<InlineMath math="|G|" /> が <InlineMath math="n!" /> を割り切らないとする。このとき <InlineMath math="H" /> は <InlineMath math="G" /> の自明でない正規部分群を含み、とくに <InlineMath math="G" /> は単純群でないことを示せ。また、位数 36 の群で位数 9 の部分群をもつものは単純群でないことを導け。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G" /> を <InlineMath math="G/H" /> に左乗法で作用させる（Example 1.1-5）。その置換表現を <InlineMath math="\rho : G \to S_{G/H}" /> とし、<InlineMath math="K = \ker\rho" /> とおく。Proposition 1.3-3 より <InlineMath math="K" /> は正規部分群であり、Example 1.3-4 より <InlineMath math="\displaystyle K = \bigcap_a aHa^{-1} \subset H" /> である。</p>
                        <p className="mt-4"><InlineMath math="K = \{e\}" /> と仮定すると、<InlineMath math="\rho" /> は単射なので <InlineMath math="G" /> は <InlineMath math="S_{G/H}" />（位数 <InlineMath math="n!" />）の部分群と同型になり、ラグランジュの定理より <InlineMath math="|G|" /> は <InlineMath math="n!" /> を割り切る。これは仮定に反するので <InlineMath math="K \neq \{e\}" /> である。また <InlineMath math="n \geq 2" /> より <InlineMath math="H \neq G" /> なので <InlineMath math="K \subset H \subsetneq G" /> である。よって <InlineMath math="K" /> は <InlineMath math="H" /> に含まれる自明でない真の正規部分群であり、<InlineMath math="G" /> は単純群でない。</p>
                        <p className="mt-4">位数 36 の群が位数 9 の部分群 <InlineMath math="H" /> をもつとき、指数は <InlineMath math="n = 4" /> であり、<InlineMath math="36" /> は <InlineMath math="4! = 24" /> を割り切らない。よって前半より、この群は単純群でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={10}>
                    <p>有限群 <InlineMath math="G" /> の位数を割り切る最小の素数を <InlineMath math="p" /> とする。指数 <InlineMath math="p" /> の部分群 <InlineMath math="H" /> は正規部分群であることを示せ。</p>
                    <ExerciseSolution>
                        <p>問題 1.9 と同様に、<InlineMath math="G" /> の <InlineMath math="G/H" /> への左乗法作用の核を <InlineMath math="K" /> とすると、<InlineMath math="K" /> は正規部分群で <InlineMath math="K \subset H" /> である。第一同型定理（2-8 群論I の Theorem 6.1-1）より <InlineMath math="G/K" /> は <InlineMath math="S_{G/H}" />（位数 <InlineMath math="p!" />）の部分群と同型なので、<InlineMath math="[G : K]" /> は <InlineMath math="p!" /> を割り切る。また <InlineMath math="[G : K]" /> は <InlineMath math="|G|" /> の約数である。</p>
                        <p className="mt-4"><InlineMath math="[G : K]" /> の素因数 <InlineMath math="q" /> をとる。<InlineMath math="q" /> は <InlineMath math="|G|" /> を割り切るので <InlineMath math="q \geq p" /> であり、<InlineMath math="p!" /> を割り切るので <InlineMath math="q \leq p" /> である。よって <InlineMath math="[G : K]" /> の素因数は <InlineMath math="p" /> だけである。さらに <InlineMath math="p^2" /> は <InlineMath math="p!" /> を割り切らない（<InlineMath math="p!" /> の因数のうち <InlineMath math="p" /> の倍数は <InlineMath math="p" /> 自身だけ）ので、<InlineMath math="[G : K] \in \{1, p\}" /> である。</p>
                        <p className="mt-4">一方 <InlineMath math="K \subset H" /> より <InlineMath math="[G : K] = [G : H][H : K] \geq p" /> なので（2-8 群論I の Proposition 3.4-1）、<InlineMath math="[G : K] = p = [G : H]" /> となり、<InlineMath math="[H : K] = 1" />、すなわち <InlineMath math="H = K" /> である。<InlineMath math="K" /> は正規部分群なので、<InlineMath math="H" /> は正規部分群である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="1" number={11}>
                    <p><InlineMath math="G" /> を <InlineMath math="p" />-群とし、<InlineMath math="N" /> を <InlineMath math="\{e\}" /> でない正規部分群とする。<InlineMath math="N \cap Z(G) \neq \{e\}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="N" /> は正規部分群なので、<InlineMath math="g \cdot n = gng^{-1}" /> は <InlineMath math="G" /> の <InlineMath math="N" /> への作用である（作用の条件は共役作用と同じ計算で確かめられる）。この作用のすべての元で固定される点の集合は</p>
                        <BlockMath math="N^G = \{n \in N \mid gng^{-1} = n \ (g \in G)\} = N \cap Z(G)" />
                        <p>である。Proposition 1.4-1 より <InlineMath math="|N \cap Z(G)| \equiv |N| \pmod p" /> である。<InlineMath math="N" /> は <InlineMath math="p" />-群 <InlineMath math="G" /> の部分群なので、ラグランジュの定理より <InlineMath math="|N|" /> は <InlineMath math="p" /> の冪であり、<InlineMath math="N \neq \{e\}" /> より <InlineMath math="p" /> の倍数である。よって <InlineMath math="|N \cap Z(G)|" /> も <InlineMath math="p" /> の倍数であり、<InlineMath math="e \in N \cap Z(G)" /> より <InlineMath math="|N \cap Z(G)| \geq p > 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>


                <ExerciseProblem chapterId="1" number={12}>
                    <p>有限群 <InlineMath math="G" /> が集合 <InlineMath math="X" /> に忠実かつ原始的に作用し、<InlineMath math="N" /> が <InlineMath math="G" /> の自明でないアーベル正規部分群であるとする。このとき <InlineMath math="|X|" /> は素数の冪であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>忠実性より <InlineMath math="N" /> は自明に作用しないので、Theorem 1.5-2 より <InlineMath math="N" /> は可移である。</p>
                        <p><InlineMath math="n \in N" /> が点 <InlineMath math="x" /> を固定するとする。任意の点は <InlineMath math="m x" />（<InlineMath math="m \in N" />）と書け、<InlineMath math="N" /> はアーベル群なので <InlineMath math="n (m x) = m (n x) = m x" /> となる。忠実性より <InlineMath math="n = 1" /> である。よって <InlineMath math="|N| = |X|" /> である。</p>
                        <p><InlineMath math="p" /> を <InlineMath math="|N|" /> の素因子とし、<InlineMath math="M = \{ n \in N \mid n^p = 1 \}" /> とおく。<InlineMath math="M" /> は自明でない部分群で、共役で保たれるので <InlineMath math="G" /> の正規部分群である。再び Theorem 1.5-2 より <InlineMath math="M" /> は可移なので、<InlineMath math="|M| \geq |X| = |N|" /> となり <InlineMath math="M = N" /> である。したがって <InlineMath math="N" /> のすべての元の位数は <InlineMath math="1" /> か <InlineMath math="p" /> で、<InlineMath math="|X| = |N|" /> は <InlineMath math="p" /> の冪である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
