import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DifferentialForms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">曲線の上で積分されるのは1次形式でした。曲面や高次元の図形の上で積分される量は、向きを入れ替えると符号が変わる多重線形な量、すなわち微分形式です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">面を通過する流量は、面の2本の辺のベクトルから決まります。2本を入れ替えると面の向きが逆になり、符号が変わります。この性質をもつ量が微分形式です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">k次微分形式</h2>
            <p className="leading-relaxed">多重線形代数学で、交代 <InlineMath math="k" /> 形式の空間 <InlineMath math="\mathcal{A}^k(V)" /> と外積空間 <InlineMath math="\Lambda^kV^*" /> を同一視しました。この同一視では <InlineMath math="(\varphi^1 \wedge \cdots \wedge \varphi^k)(v_1, \ldots, v_k) = \det(\varphi^i(v_j))" /> です。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (微分形式)">
                <p>各点 <InlineMath math="p" /> に <InlineMath math="\omega_p \in \Lambda^kT_p^*M" /> を滑らかに対応させるものを、<InlineMath math="k" /> 次<b>微分形式（differential form）</b>、または <InlineMath math="k" />-形式という。その全体を <InlineMath math="\Omega^k(M)" /> と書く。<InlineMath math="\Omega^0(M) = C^\infty(M)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (平面の2次形式)">
                <p><InlineMath math="dx \wedge dy" /> は、2つの接ベクトル <InlineMath math="u, v" /> に <InlineMath math="u^1v^2 - u^2v^1" /> を対応させる。これは <InlineMath math="u, v" /> が張る平行四辺形の符号付き面積である。<InlineMath math="dy \wedge dx = -dx \wedge dy" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">微分形式は、交代的な <InlineMath math="(0,k)" /> 型テンソル場です。「滑らか」は、テンソル場として滑らかであることを意味します。したがって <InlineMath math="\Lambda^kT^*M" /> もベクトル束になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">交代性のため、同じベクトルを2回入れると値は <InlineMath math="0" /> になります。したがって、次元を超える次数の形式は、恒等的に <InlineMath math="0" /> になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">局所座標表示</h2>
            <p className="leading-relaxed">添字の増加列 <InlineMath math="I = (i_1 < \cdots < i_k)" /> に対し <InlineMath math="dx^I = dx^{i_1} \wedge \cdots \wedge dx^{i_k}" /> と書きます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (座標表示)">
                <p>局所座標の範囲で、<InlineMath math="k" />-形式は一意に次の形に書ける。</p>
                <BlockMath math="\omega = \sum_I\omega_I\,dx^I" />
                <p>係数は <InlineMath math="\omega_I = \omega(\partial_{i_1}, \ldots, \partial_{i_k})" /> で、<InlineMath math="\omega" /> が滑らかであることは、すべての <InlineMath math="\omega_I" /> が滑らかであることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>多重線形代数学より <InlineMath math="dx^I" /> は <InlineMath math="\Lambda^kT_p^*M" /> の基底で、<InlineMath math="dx^I(\partial_J)" /> は <InlineMath math="I = J" /> のとき <InlineMath math="1" />、それ以外で <InlineMath math="0" /> である。これで表示と係数の式が従う。滑らかさは、テンソル場の成分の滑らかさである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">基底の個数は、次元と次数から決まる二項係数です。座標表示では、添字を小さい順に並べた基底だけを使うと、表し方が一意になります。</p>
            <p className="leading-relaxed">3次元では、1次形式と2次形式がどちらも3個の成分をもつため、ベクトル解析では両方をベクトル場として扱っていました。</p>

            <p className="leading-relaxed">3次元の場合に、基底を書き下します。</p>

            <ContentBox type="example" title="Example 6.1-2 (3次元の場合)">
                <p><InlineMath math="\mathbb{R}^3" /> では、1-形式は <InlineMath math="P\,dx + Q\,dy + R\,dz" />、2-形式は <InlineMath math="A\,dy \wedge dz + B\,dz \wedge dx + C\,dx \wedge dy" />、3-形式は <InlineMath math="f\,dx \wedge dy \wedge dz" /> と書ける。次元はそれぞれ <InlineMath math="3, 3, 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="k > n" /> では <InlineMath math="\Lambda^kT_p^*M = 0" /> なので、<InlineMath math="n" /> 次元多様体の微分形式は <InlineMath math="0" /> 次から <InlineMath math="n" /> 次までです。また <InlineMath math="C^\infty(M)" /> 線形で交代的な <InlineMath math="\tau : \mathfrak{X}(M)^k \to C^\infty(M)" /> は、Theorem 5.3-1 より <InlineMath math="k" />-形式と同じものです。</p>

            <ContentBox type="remark" title="向きをもつ面積">
                <p>物理の流束は「面を通り抜ける量」で、面の向きを変えると符号が変わります。2-形式は、小さな面の切れ端に数を対応させる量として、この性質を最初から備えています。長さや面積の測り方（計量）を使わずに定義できる点が重要です。</p>
            </ContentBox>
            <p className="leading-relaxed">本節で、積分される側の対象が定まりました。次節では、形式どうしの積を定義して、複雑な形式を単純な形式から組み立てます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="k" />-形式は、各点の交代 <InlineMath math="k" /> 形式を滑らかに並べたものである（Definition 6.1-1）。</li>
                    <li>局所座標では <InlineMath math="dx^I" /> の1次結合で書ける（Proposition 6.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
