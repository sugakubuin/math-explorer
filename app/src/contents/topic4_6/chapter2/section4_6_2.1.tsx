import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SmoothMaps() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">滑らかな多様体どうしを比べるには、その間の「滑らかな写像」が必要です。定義の方針は単純で、座標で表して微分できればよいとします。座標変換が滑らかなので、この条件はチャートの選び方によりません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">写像が滑らかかどうかは、定義域と値域の両方でチャートを選び、座標どうしの関数にして調べます。これは、曲がった空間の問題を、ユークリッド空間の問題に移して判定する方法です。</p>
            <p className="leading-relaxed">定義では、各点でそのようなチャートの組が1つとれれば十分です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">滑らかな写像</h2>

            <ContentBox type="definition" title="Definition 2.1-1 (滑らかな写像)">
                <p>滑らかな多様体の間の写像 <InlineMath math="F : M \to N" /> が<b>滑らか（smooth、<InlineMath math="C^\infty" /> 級）</b>であるとは、各点 <InlineMath math="p" /> に、<InlineMath math="p" /> のチャート <InlineMath math="(U,\varphi)" /> と <InlineMath math="F(p)" /> のチャート <InlineMath math="(V,\psi)" /> で <InlineMath math="F(U) \subset V" /> となり</p>
                <BlockMath math="\psi \circ F \circ \varphi^{-1} : \varphi(U) \to \psi(V)" />
                <p>が <InlineMath math="C^\infty" /> 級となるものがとれることをいう。<InlineMath math="M" /> 上の実数値の滑らかな関数の全体を <InlineMath math="C^\infty(M)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (球面から射影空間へ)">
                <p><InlineMath math="\pi : S^n \to \mathbb{R}P^n" />、<InlineMath math="\pi(x) = [x]" /> は滑らかである。実際、<InlineMath math="x_i \ne 0" /> の部分では、<InlineMath math="\mathbb{R}P^n" /> の座標は <InlineMath math="x_j/x_i" /> で、<InlineMath math="S^n" /> の立体射影の座標の有理式として表される。</p>
            </ContentBox>
            <p className="leading-relaxed">定義では「あるチャート」で調べましたが、結果はどのチャートでも同じです。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (基本性質)">
                <p>(1) 滑らかな写像は連続で、その座標表示はどのチャートの組でも滑らかである。</p>
                <p>(2) 滑らかな写像の合成は滑らかである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 定義のチャートで <InlineMath math="F = \psi^{-1} \circ (\psi F \varphi^{-1}) \circ \varphi" /> なので、<InlineMath math="p" /> の近くで連続である。別のチャート <InlineMath math="\varphi'" />、<InlineMath math="\psi'" /> での表示は</p>
                <BlockMath math="(\psi'\psi^{-1}) \circ (\psi F \varphi^{-1}) \circ (\varphi\varphi'^{-1})" />
                <p>で、滑らかな写像の合成である。(2) 座標表示の合成が合成の座標表示になるので、<InlineMath math="\mathbb{R}^n" /> の合成則に帰着する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">滑らかな写像の合成は滑らかで、恒等写像も滑らかです。これらの性質があるので、多様体と滑らかな写像は、1つのまとまった理論の対象になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">微分同相</h2>
            <p className="leading-relaxed">多様体として「同じ」とは、滑らかさを保って行き来できることです。</p>

            <ContentBox type="definition" title="Definition 2.1-2 (微分同相写像)">
                <p>滑らかな全単射 <InlineMath math="F : M \to N" /> で、逆写像も滑らかなものを<b>微分同相写像（diffeomorphism）</b>という。そのような写像があるとき、<InlineMath math="M" /> と <InlineMath math="N" /> は<b>微分同相（diffeomorphic）</b>であるといい、<InlineMath math="M \cong N" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (射影直線と円周)">
                <p><InlineMath math="F : \mathbb{R}P^1 \to S^1" /> を次で定める。</p>
                <BlockMath math="F([a : b]) = \frac{(a^2 - b^2,\ 2ab)}{a^2 + b^2}" />
                <p>定数倍しても値は変わらない。逆写像は、<InlineMath math="(x,y) \ne (-1,0)" /> で <InlineMath math="[1+x : y]" />、<InlineMath math="(x,y) \ne (1,0)" /> で <InlineMath math="[y : 1-x]" /> と表される。どちらも滑らかなので、<InlineMath math="F" /> は微分同相写像である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (2つの構造をもつ直線)">
                <p><InlineMath math="\mathbb{R}_\psi" /> をチャート <InlineMath math="\psi(x) = x^3" /> で構造を入れた直線とする。<InlineMath math="F : \mathbb{R} \to \mathbb{R}_\psi" />、<InlineMath math="F(x) = x^{1/3}" /> の座標表示は <InlineMath math="\psi(F(x)) = x" /> である。逆写像の表示も恒等写像なので、<InlineMath math="F" /> は微分同相写像である。構造は異なるが、多様体としては同じである。</p>
            </ContentBox>
            <p className="leading-relaxed">2つの例を比べると、同じ図形でも見かけの座標は異なることがわかります。微分同相であれば本質的には同じ多様体とみなせます。写像とその逆の両方を、座標で確かめることが大切です。</p>

            <p className="leading-relaxed">微分同相写像は次元を保ちます。座標表示が互いに逆な滑らかな写像になり、Proposition 1.3-1 の議論がそのまま使えるからです。また、リー群 <InlineMath math="G" /> では、左からの積 <InlineMath math="L_g(x) = gx" /> が <InlineMath math="L_{g^{-1}}" /> を逆にもつ微分同相写像です。</p>

            <ContentBox type="remark" title="分類という問題">
                <p>連結な1次元の滑らかな多様体は、微分同相を除いて直線と円周の2つしかありません。2次元の閉じた曲面は、向き付け可能性と種数で分類されます。次元が上がると分類は急激に難しくなり、不変量の構成が重要になります。第8章のコホモロジーはその代表です。</p>
            </ContentBox>
            <p className="leading-relaxed">微分同相で移り合う多様体は、微分に関する性質がすべて一致します。幾何学の目的の1つは、そのような違いを除いて多様体を分類することです。次節では、接ベクトルを定義します。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>写像の滑らかさは、座標表示の滑らかさで定める（Definition 2.1-1）。</li>
                    <li>この条件はチャートによらず、合成で保たれる（Proposition 2.1-1）。</li>
                    <li>微分同相写像で移り合う多様体は、同じものとみなす（Definition 2.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
