import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_2_1, Fig1_2_2 } from '../figures/Figures';

export default function ChartsAndAtlases() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">多様体の上で計算するには、点に座標を与える必要があります。地図帳のように、座標を与える地図をいくつも用意して全体を覆います。大切なのは、地図の重なる部分で座標の読み替えがどうなるかです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">チャートは、多様体の一部分に数の組を割り当てる対応です。地球の地図帳では、各ページが1つのチャートにあたります。どの地点も少なくとも1つのページに載っていることが必要です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">チャート</h2>

            <ContentBox type="definition" title="Definition 1.2-1 (チャート)">
                <p><InlineMath math="n" /> 次元位相多様体 <InlineMath math="M" /> の開集合 <InlineMath math="U" /> と、<InlineMath math="\mathbb{R}^n" /> の開集合への同相写像 <InlineMath math="\varphi : U \to \varphi(U)" /> の組 <InlineMath math="(U, \varphi)" /> を<b>チャート（chart）</b>、座標近傍、または局所座標系という。<InlineMath math="\varphi(p) = (x^1(p), \ldots, x^n(p))" /> の各成分 <InlineMath math="x^i" /> を<b>局所座標（local coordinates）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (平面の極座標)">
                <p><InlineMath math="U" /> を平面から非正の実軸を除いた集合とする。<InlineMath math="\varphi(x,y) = (r,\theta)" />、<InlineMath math="r = \sqrt{x^2+y^2}" />、<InlineMath math="\theta \in (-\pi,\pi)" /> は偏角、と定めると、<InlineMath math="(U,\varphi)" /> は <InlineMath math="\mathbb{R}^2" /> のチャートである。</p>
            </ContentBox>

            <Figure label="Figure 1.2-1" caption={<>極座標のチャート。</>}>
                <Fig1_2_1 />
            </Figure>
            <p className="leading-relaxed">1枚のチャートで全体を覆えるとは限りません。コンパクトな円周は、<InlineMath math="\mathbb{R}" /> の開集合と同相にならないからです。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (アトラスと座標変換)">
                <p><InlineMath math="M" /> を覆うチャートの族 <InlineMath math="\{(U_\alpha, \varphi_\alpha)\}" /> を<b>アトラス（atlas）</b>、または座標近傍系という。<InlineMath math="U_\alpha \cap U_\beta \ne \emptyset" /> のとき</p>
                <BlockMath math="\varphi_\beta \circ \varphi_\alpha^{-1} : \varphi_\alpha(U_\alpha \cap U_\beta) \to \varphi_\beta(U_\alpha \cap U_\beta)" />
                <p>を<b>座標変換（transition map）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (円周の立体射影)">
                <p><InlineMath math="S^1" /> から北極 <InlineMath math="N = (0,1)" /> を除いた <InlineMath math="U_N" /> と、南極 <InlineMath math="S = (0,-1)" /> を除いた <InlineMath math="U_S" /> をとる。<InlineMath math="u = x/(1-y)" />、<InlineMath math="v = x/(1+y)" /> はそれぞれ <InlineMath math="\mathbb{R}" /> への同相写像である。重なりの上で <InlineMath math="uv = x^2/(1-y^2) = 1" /> なので、座標変換は <InlineMath math="v = 1/u" />（<InlineMath math="u \ne 0" />）である。</p>
            </ContentBox>

            <Figure label="Figure 1.2-2" caption={<>円周の立体射影と座標変換。</>}>
                <Fig1_2_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">2つのページに同じ地点が載っていれば、一方の座標から他方の座標への読み替えが定まります。この読み替えはユークリッド空間の開集合の間の写像なので、ふつうの微積分で性質を調べられます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">滑らかな整合性</h2>
            <p className="leading-relaxed">座標変換は <InlineMath math="\mathbb{R}^n" /> の開集合の間の同相写像です。これが何回でも微分できることを要求すると、「微分できる」という性質がチャートの選び方によらなくなります。</p>

            <ContentBox type="definition" title="Definition 1.2-3 (滑らかな整合性)">
                <p>2つのチャートは、重ならないか、または座標変換が両方向とも <InlineMath math="C^\infty" /> 級であるとき、<b><InlineMath math="C^\infty" /> 級に整合的（smoothly compatible）</b>であるという。どの2枚も整合的なアトラスを<b><InlineMath math="C^\infty" /> 級アトラス（smooth atlas）</b>という。以下、<InlineMath math="C^\infty" /> 級であることを<b>滑らか</b>ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (整合しないチャート)">
                <p><InlineMath math="\mathbb{R}" /> の2つのチャート <InlineMath math="\varphi(x) = x" /> と <InlineMath math="\psi(x) = x^3" /> は、どちらも同相写像である。<InlineMath math="\psi \circ \varphi^{-1}(x) = x^3" /> は滑らかだが、逆向きの <InlineMath math="\varphi \circ \psi^{-1}(y) = y^{1/3}" /> は <InlineMath math="0" /> で微分できない。よって2つは整合的でない。</p>
            </ContentBox>
            <p className="leading-relaxed">整合性を確かめるには、重なりの上で2つの読み替えを式に書き、何回でも微分できることを調べます。片方向だけでなく、逆向きの読み替えも必要です。</p>

            <p className="leading-relaxed">整合性は一般には推移的ではありません。ただし、あるアトラス全体と整合的なチャートどうしは整合的になります。</p>

            <ContentBox type="lemma" title="Lemma 1.2-1 (整合性の伝播)">
                <p><InlineMath math="\mathcal{A}" /> を <InlineMath math="C^\infty" /> 級アトラスとする。チャート <InlineMath math="(V,\psi)" /> と <InlineMath math="(W,\chi)" /> がともに <InlineMath math="\mathcal{A}" /> のすべてのチャートと整合的ならば、この2枚も整合的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p \in V \cap W" /> に対し、<InlineMath math="p \in U" /> となる <InlineMath math="(U,\varphi) \in \mathcal{A}" /> がある。<InlineMath math="\chi(U \cap V \cap W)" /> の上で</p>
                <BlockMath math="\psi \circ \chi^{-1} = (\psi \circ \varphi^{-1}) \circ (\varphi \circ \chi^{-1})" />
                <p>で、右辺は滑らかな写像の合成である。<InlineMath math="p" /> は任意なので <InlineMath math="\psi \circ \chi^{-1}" /> は滑らかである。逆向きも同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="向きや長さはまだない">
                <p>アトラスが与えるのは「どの関数が滑らかか」という情報だけです。2点間の距離や接線の長さ、角度は定まりません。それらを測るにはリーマン計量という追加の構造が必要で、微分幾何で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">多様体の上の微分の議論は、すべてチャートを通して行います。ただし、結果がチャートの選び方によらないことを、そのつど確かめる必要があります。整合性はその保証です。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>チャートは、開集合に <InlineMath math="\mathbb{R}^n" /> の座標を与える同相写像である（Definition 1.2-1）。</li>
                    <li>全体を覆うチャートの族がアトラスで、重なりでは座標変換が定まる（Definition 1.2-2）。</li>
                    <li>座標変換がすべて滑らかなアトラスを <InlineMath math="C^\infty" /> 級アトラスという（Definition 1.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
