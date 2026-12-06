import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function Exercises3_8_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">

                <ExerciseProblem chapterId="2" number={1}>
                    <p>バーンサイドの補題を述べよ。また、巡回群 <InlineMath math="\langle (1\,2\,3) \rangle \subset S_4" /> を <InlineMath math="\{1, 2, 3, 4\}" /> に自然に作用させたときの軌道の個数を、この補題で求めよ。</p>
                    <ExerciseSolution>
                        <p>有限群 <InlineMath math="G" /> が有限集合 <InlineMath math="X" /> に作用するとき、軌道の個数は <InlineMath math="\displaystyle \frac{1}{|G|}\sum_{g \in G}|X^g|" /> に等しい（Theorem 2.2-1）。</p>
                        <p className="mt-4">群の元は <InlineMath math="e" />、<InlineMath math="(1\,2\,3)" />、<InlineMath math="(1\,3\,2)" /> で、不動点の個数はそれぞれ 4、1、1（点 4 のみ）である。よって軌道の個数は <InlineMath math="(4 + 1 + 1)/3 = 2" /> であり、実際に軌道は <InlineMath math="\{1, 2, 3\}" /> と <InlineMath math="\{4\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p><InlineMath math="S_4" /> を <InlineMath math="\{1, 2, 3, 4\}" /> に自然に作用させる。各巡回型の置換について不動点の個数を求め、<InlineMath math="\displaystyle \frac{1}{24}\sum_{\sigma \in S_4}|X^\sigma| = 1" /> を確かめよ。</p>
                    <ExerciseSolution>
                        <p>不動点の個数は長さ 1 の巡回置換の個数である（Example 2.1-2）。巡回型ごとの個数と不動点の個数は次のとおりである。</p>
                        <p>恒等置換 1 個：4。互換 6 個：2。3-巡回置換 8 個：1。型 <InlineMath math="(2, 2)" /> の置換 3 個：0。4-巡回置換 6 個：0。</p>
                        <p>個数の合計は <InlineMath math="1 + 6 + 8 + 3 + 6 = 24" /> であり、</p>
                        <BlockMath math="\frac{4 + 6 \times 2 + 8 \times 1}{24} = \frac{24}{24} = 1" />
                        <p>となる。自然な作用は推移的なので、Theorem 2.2-1 の軌道の個数 1 と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>正三角形の 3 つの頂点を白と黒の 2 色で塗る。回転と裏返しで重なるもの（二面体群 <InlineMath math="D_3" /> の作用）を同一視すると、塗り方は何通りか。バーンサイドの補題を用いて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="D_3" /> の 6 個の元の頂点上の巡回置換の個数は、恒等変換が 3、回転 <InlineMath math="r, r^2" /> がどちらも 1、3 つの鏡映がどれも 2（1 頂点を固定し、2 頂点を入れ替える）である。Proposition 2.2-1 と Theorem 2.2-1 より</p>
                        <BlockMath math="\frac{2^3 + 2 \times 2^1 + 3 \times 2^2}{6} = \frac{24}{6} = 4" />
                        <p>通りである。実際、黒い頂点の個数が 0、1、2、3 の 4 通りである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="basic">

                <ExerciseProblem chapterId="2" number={4}>
                    <p>5 個のビーズを 3 色で塗ったネックレスについて、回転だけで重なるものを同一視した場合と、裏返しも同一視した場合の、それぞれの塗り方の個数を求めよ。</p>
                    <ExerciseSolution>
                        <p>回転のみの場合、Proposition 2.3-1 で <InlineMath math="n = 5" />、<InlineMath math="k = 3" /> とすると、5 の約数は 1 と 5、<InlineMath math="\varphi(1) = 1" />、<InlineMath math="\varphi(5) = 4" /> なので</p>
                        <BlockMath math="\frac{3^5 + 4 \times 3}{5} = \frac{255}{5} = 51" />
                        <p>通りである。</p>
                        <p className="mt-4">裏返しも同一視する場合は <InlineMath math="D_5" />（位数 10）で考える。鏡映 <InlineMath math="x \mapsto -x + k" /> の不動点は <InlineMath math="2x \equiv k \pmod 5" /> のただ 1 つの解であり、残りの 4 個は 2 組入れ替わるので、巡回置換の個数は 3 である。5 つの鏡映の寄与は <InlineMath math="5 \times 3^3 = 135" /> なので</p>
                        <BlockMath math="\frac{255 + 135}{10} = 39" />
                        <p>通りである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p><InlineMath math="3 \times 3" /> のマス目の 9 個のマスを白と黒で塗る。マス目全体を <InlineMath math="90^\circ" /> ずつ回転させて重なるものを同一視すると、塗り方は何通りか。</p>
                    <ExerciseSolution>
                        <p>回転群は <InlineMath math="\{e, r, r^2, r^3\}" />（<InlineMath math="r" /> は <InlineMath math="90^\circ" /> 回転）である。マスは中央 1 個、角 4 個、辺の中央 4 個に分かれる。</p>
                        <p>(1) <InlineMath math="e" />：9 マスすべて固定、<InlineMath math="c = 9" />、不動点 <InlineMath math="2^9 = 512" />。</p>
                        <p>(2) <InlineMath math="r, r^3" />：中央を固定し、角 4 個と辺 4 個をそれぞれ巡回させるので <InlineMath math="c = 3" />、不動点 8。</p>
                        <p>(3) <InlineMath math="r^2" />：中央を固定し、角を 2 組、辺を 2 組入れ替えるので <InlineMath math="c = 5" />、不動点 32。</p>
                        <p>Theorem 2.2-1 より</p>
                        <BlockMath math="\frac{512 + 8 + 32 + 8}{4} = \frac{560}{4} = 140" />
                        <p>通りである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>立方体の 6 つの面を 3 色で塗り、回転で重なるものを同一視すると、塗り方は何通りか。</p>
                    <ExerciseSolution>
                        <p>Example 2.3-6 の回転の分類を使う。各種類の巡回置換の個数は、恒等変換（1 個）が 6、面の軸の <InlineMath math="90^\circ, 270^\circ" /> 回転（6 個）が 3、面の軸の <InlineMath math="180^\circ" /> 回転（3 個）が 4、頂点の軸の回転（8 個）が 2、辺の軸の回転（6 個）が 3 である。Proposition 2.2-1 より不動点の個数は <InlineMath math="3^c" /> なので、</p>
                        <BlockMath math="\begin{aligned} &\frac{3^6 + 6 \times 3^3 + 3 \times 3^4 + 8 \times 3^2 + 6 \times 3^3}{24} \\ &= \frac{729 + 162 + 243 + 72 + 162}{24} \\ &= \frac{1368}{24} = 57 \end{aligned}" />
                        <p>通りである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p>正四面体の 4 つの頂点を <InlineMath math="k" /> 色で塗り、回転で重なるものを同一視すると、塗り方は <InlineMath math="(k^4 + 11k^2)/12" /> 通りであることを示せ。また <InlineMath math="k = 2" /> のときの値を求め、実際の塗り方と比べよ。</p>
                    <ExerciseSolution>
                        <p>正四面体の回転群 <InlineMath math="T" />（位数 12）の元の頂点上の巡回置換の個数を数える（Proposition 2.3-2 より、これは <InlineMath math="A_4" /> の元の巡回型を調べることと同じである）。</p>
                        <p>(1) 恒等変換 1 個：<InlineMath math="c = 4" />。</p>
                        <p>(2) 頂点を通る軸のまわりの回転 8 個（3-巡回置換）：軸上の頂点を固定し、残りの 3 頂点を巡回させるので <InlineMath math="c = 2" />。</p>
                        <p>(3) 辺の中点を結ぶ軸のまわりの <InlineMath math="180^\circ" /> 回転 3 個（型 <InlineMath math="(2, 2)" /> の置換）：頂点を 2 組入れ替えるので <InlineMath math="c = 2" />。</p>
                        <p>Proposition 2.2-1 と Theorem 2.2-1 より、塗り方は</p>
                        <BlockMath math="\frac{k^4 + 8k^2 + 3k^2}{12} = \frac{k^4 + 11k^2}{12}" />
                        <p>通りである。<InlineMath math="k = 2" /> なら <InlineMath math="(16 + 44)/12 = 5" /> 通りであり、これは黒い頂点の個数が 0、1、2、3、4 の 5 通りに一致する（黒の個数が同じ塗り方は、<InlineMath math="A_4" /> が 4 頂点のどの 2 点の組も他の任意の 2 点の組に移すので、すべて回転で重なる）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>

            <ExerciseCategory type="advanced">

                <ExerciseProblem chapterId="2" number={8}>
                    <p>素数 <InlineMath math="p" /> と正の整数 <InlineMath math="k" /> について、<InlineMath math="p" /> 個のビーズを <InlineMath math="k" /> 色で塗ったネックレスの個数（回転で同一視）を考えることで、<InlineMath math="k^p \equiv k \pmod p" />（フェルマーの小定理）を示せ。</p>
                    <ExerciseSolution>
                        <p>Proposition 2.3-1 で <InlineMath math="n = p" /> とする。<InlineMath math="p" /> の約数は 1 と <InlineMath math="p" /> で、<InlineMath math="\varphi(1) = 1" />、<InlineMath math="\varphi(p) = p - 1" /> なので、回転で同一視した塗り方の個数は</p>
                        <BlockMath math="N = \frac{k^p + (p - 1)k}{p}" />
                        <p>である。<InlineMath math="N" /> は軌道の個数なので整数である（Theorem 2.2-1）。よって <InlineMath math="k^p + (p - 1)k = k^p - k + pk" /> は <InlineMath math="p" /> の倍数であり、<InlineMath math="pk" /> も <InlineMath math="p" /> の倍数なので、<InlineMath math="k^p - k" /> は <InlineMath math="p" /> の倍数である。すなわち <InlineMath math="k^p \equiv k \pmod p" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>有限群 <InlineMath math="G" /> が有限集合 <InlineMath math="X" /> に作用しているとき、<InlineMath math="G" /> を <InlineMath math="X \times X" /> に <InlineMath math="g \cdot (x, y) = (g \cdot x, g \cdot y)" /> で作用させる。この作用の軌道の個数を <InlineMath math="m" /> とすると</p>
                    <BlockMath math="\sum_{g \in G}|X^g|^2 = m\,|G|" />
                    <p>が成り立つことを示せ。さらに、<InlineMath math="|X| \geq 2" /> で、<InlineMath math="x \neq y" />、<InlineMath math="x' \neq y'" /> となる任意の組について <InlineMath math="g \cdot x = x'" />、<InlineMath math="g \cdot y = y'" /> となる <InlineMath math="g" /> が存在するとき（2 重可移な作用）、<InlineMath math="\displaystyle \sum_g |X^g|^2 = 2|G|" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>まず <InlineMath math="g \cdot (x, y) = (g \cdot x, g \cdot y)" /> が作用であることは、成分ごとに作用の条件が成り立つことから従う。<InlineMath math="(x, y)" /> が <InlineMath math="g" /> で固定されることは、<InlineMath math="g \cdot x = x" /> かつ <InlineMath math="g \cdot y = y" /> と同値なので、<InlineMath math="(X \times X)^g = X^g \times X^g" /> であり、<InlineMath math="|(X \times X)^g| = |X^g|^2" /> である。<InlineMath math="X \times X" /> への作用にバーンサイドの補題（Theorem 2.2-1）を適用すると</p>
                        <BlockMath math="m = \frac{1}{|G|}\sum_{g \in G}|X^g|^2" />
                        <p>となり、前半を得る。</p>
                        <p className="mt-4">後半を示す。対角集合 <InlineMath math="\Delta = \{(x, x) \mid x \in X\}" /> とその補集合 <InlineMath math="\Delta^c = \{(x, y) \mid x \neq y\}" /> は、どちらも作用で保たれる（<InlineMath math="g \cdot x = g \cdot y" /> と <InlineMath math="x = y" /> は同値なので）。2 重可移性の仮定より <InlineMath math="\Delta^c" /> の任意の 2 点は移り合うので、<InlineMath math="\Delta^c" /> は 1 つの軌道である（<InlineMath math="|X| \geq 2" /> より空でない）。また、<InlineMath math="x \neq x'" /> について、<InlineMath math="|X| \geq 2" /> から <InlineMath math="y \neq x" />、<InlineMath math="y' \neq x'" /> となる <InlineMath math="y, y'" /> をとり仮定を使えば <InlineMath math="g \cdot x = x'" /> となる <InlineMath math="g" /> があるので、<InlineMath math="G" /> は <InlineMath math="X" /> に推移的に作用し、<InlineMath math="\Delta" /> も 1 つの軌道である。よって <InlineMath math="m = 2" /> であり、前半より <InlineMath math="\displaystyle \sum_g |X^g|^2 = 2|G|" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>有限群 <InlineMath math="G" /> の共役類の個数を <InlineMath math="k(G)" /> とする。</p>
                    <p>(1) 可換な元の組の個数について <InlineMath math="|\{(g, h) \in G \times G \mid gh = hg\}| = k(G)\,|G|" /> を示せ。</p>
                    <p>(2) <InlineMath math="G" /> が非可換なら <InlineMath math="k(G) \leq \frac{5}{8}|G|" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>(1) <InlineMath math="G" /> を自分自身に共役で作用させると、軌道は共役類なので軌道の個数は <InlineMath math="k(G)" /> である。<InlineMath math="g" /> の不動点集合は <InlineMath math="\{h \mid ghg^{-1} = h\} = C_G(g)" /> なので、Theorem 2.2-1 より</p>
                        <BlockMath math="k(G)\,|G| = \sum_{g \in G}|C_G(g)|" />
                        <p>である。右辺は <InlineMath math="g" /> ごとに <InlineMath math="g" /> と可換な <InlineMath math="h" /> を数えたものなので、可換な組の個数に等しい。</p>
                        <p className="mt-4">(2) <InlineMath math="Z = Z(G)" /> とおく。<InlineMath math="g \in Z" /> なら <InlineMath math="C_G(g) = G" /> である。<InlineMath math="g \notin Z" /> なら <InlineMath math="C_G(g)" /> は真部分群なので、ラグランジュの定理より <InlineMath math="|C_G(g)| \leq |G|/2" /> である。よって (1) より</p>
                        <BlockMath math="\begin{aligned} k(G)\,|G| &\le |Z||G| + (|G| - |Z|)\frac{|G|}{2} \\ &= \frac{|G|(|G| + |Z|)}{2} \end{aligned}" />
                        <p>である。</p>
                        <p className="mt-4">次に <InlineMath math="|Z| \leq |G|/4" /> を示す。<InlineMath math="G/Z" /> が巡回群なら <InlineMath math="G" /> はアーベル群である（Corollary 1.4-2 の証明の前半）。<InlineMath math="G" /> は非可換なので <InlineMath math="G/Z" /> は巡回群でなく、とくに位数 1 でも素数位数でもない（素数位数の群は巡回群）。よって <InlineMath math="|G/Z| \geq 4" />、すなわち <InlineMath math="|Z| \leq |G|/4" /> である。代入すると</p>
                        <BlockMath math="k(G)\,|G| \le \frac{|G|}{2}\Big(|G| + \frac{|G|}{4}\Big) = \frac{5}{8}|G|^2" />
                        <p>となり、<InlineMath math="k(G) \leq \frac{5}{8}|G|" /> を得る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

            </ExerciseCategory>
        </div>
    );
}
