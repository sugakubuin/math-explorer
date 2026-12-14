import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig10_1_3 } from '../figures/Figures';

export default function SpectrumAndResolvent() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">行列の固有値は、<InlineMath math="T - \lambda I" /> が可逆でなくなる <InlineMath math="\lambda" /> でした。無限次元では、単射であることと可逆であることが一致しないため、固有値だけでは不十分です。可逆でなくなる <InlineMath math="\lambda" /> の全体がスペクトルです。本章では、断らない限り係数体は複素数とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペクトルの定義</h2>
            <p className="leading-relaxed"><InlineMath math="X" /> を <InlineMath math="\{0\}" /> でない複素バナッハ空間、<InlineMath math="T \in B(X)" /> とします。</p>

            <ContentBox type="definition" title="Definition 10.1-1 (レゾルベント集合とスペクトル)">
                <p><InlineMath math="T - \lambda I" /> が全単射で逆が有界であるような <InlineMath math="\lambda \in \mathbb{C}" /> の全体を <InlineMath math="T" /> の<b>レゾルベント集合（resolvent set）</b> <InlineMath math="\rho(T)" /> という。その補集合 <InlineMath math="\sigma(T) = \mathbb{C} \setminus \rho(T)" /> を<b>スペクトル（spectrum）</b>という。<InlineMath math="\lambda \in \rho(T)" /> に対する次の作用素を<b>レゾルベント（resolvent）</b>という。</p>
                <BlockMath math="R(\lambda) = (T - \lambda I)^{-1}" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-1 (行列のスペクトル)">
                <p>有限次元では単射と全射が同値なので、<InlineMath math="\sigma(T)" /> は固有値の全体である。</p>
            </ContentBox>
            <p className="leading-relaxed">なお、有界逆定理により、<InlineMath math="T - \lambda I" /> が全単射なら逆は自動的に有界です。スペクトルは、可逆でない理由によって3つに分けられます。</p>

            <ContentBox type="definition" title="Definition 10.1-2 (スペクトルの分類)">
                <p><InlineMath math="\lambda \in \sigma(T)" /> を次のように分類する。</p>
                <p>(1) <InlineMath math="T - \lambda I" /> が単射でないとき、<InlineMath math="\lambda" /> は<b>点スペクトル</b> <InlineMath math="\sigma_p(T)" />（固有値）に属する。</p>
                <p>(2) 単射で値域が稠密だが全射でないとき、<b>連続スペクトル</b> <InlineMath math="\sigma_c(T)" /> に属する。</p>
                <p>(3) 単射で値域が稠密でないとき、<b>剰余スペクトル</b> <InlineMath math="\sigma_r(T)" /> に属する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-2 (掛け算作用素)">
                <p><InlineMath math="L^2(0,1)" /> の <InlineMath math="(Tf)(t) = tf(t)" /> では <InlineMath math="\sigma(T) = [0,1]" /> である。<InlineMath math="\lambda \notin [0,1]" /> なら <InlineMath math="1/(t-\lambda)" /> は有界である。<InlineMath math="\lambda \in [0,1]" /> では固有値でなく、値域は <InlineMath math="\lambda" /> の近くで <InlineMath math="0" /> になる関数をすべて含むので稠密だが、定数 <InlineMath math="1" /> は値域に属さない。よって <InlineMath math="\sigma(T) = \sigma_c(T)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">右シフトと左シフトでは、3種類のスペクトルがはっきり現れます。</p>

            <ContentBox type="example" title="Example 10.1-3 (シフト作用素)">
                <p><InlineMath math="\ell^2" /> の左シフトは、<InlineMath math="|\lambda| < 1" /> に対し固有ベクトル <InlineMath math="(1, \lambda, \lambda^2, \ldots)" /> をもつ。<InlineMath math="\|S_l\| = 1" /> なので <InlineMath math="\sigma(S_l)" /> は閉単位円板で、内部が点スペクトル、円周が連続スペクトルである。右シフト <InlineMath math="S_r = S_l^\ast" /> は固有値をもたず、<InlineMath math="|\lambda| < 1" /> は剰余スペクトルになる。</p>
            </ContentBox>

            <Figure label="Figure 10.1-1" caption={<>左シフトと右シフトのスペクトル。</>}>
                <Fig10_1_3 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レゾルベントの性質</h2>
            <p className="leading-relaxed">レゾルベントは <InlineMath math="\lambda" /> の関数として、よい性質をもちます。</p>

            <ContentBox type="theorem" title="Theorem 10.1-1 (レゾルベント方程式)">
                <p><InlineMath math="\lambda, \mu \in \rho(T)" /> に対し、次が成り立つ。</p>
                <BlockMath math="R(\lambda) - R(\mu) = (\lambda - \mu)R(\lambda)R(\mu)" />
                <p>とくに <InlineMath math="R(\lambda)" /> と <InlineMath math="R(\mu)" /> は可換である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(T - \mu) - (T - \lambda) = \lambda - \mu" /> の両辺に、左から <InlineMath math="R(\lambda)" />、右から <InlineMath math="R(\mu)" /> を掛ける。可換性は、<InlineMath math="\lambda" /> と <InlineMath math="\mu" /> を入れ替えた式と比べればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、レゾルベント集合が開集合で、<InlineMath math="R(\lambda)" /> がべき級数に展開できることを示します。</p>

            <ContentBox type="theorem" title="Theorem 10.1-2 (レゾルベントの解析性)">
                <p><InlineMath math="\rho(T)" /> は開集合である。<InlineMath math="\mu \in \rho(T)" />、<InlineMath math="|\lambda - \mu| < 1/\|R(\mu)\|" /> ならば <InlineMath math="\lambda \in \rho(T)" /> で</p>
                <BlockMath math="R(\lambda) = \sum_{n=0}^\infty (\lambda - \mu)^n R(\mu)^{n+1}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T - \lambda = (T - \mu)\bigl(I - (\lambda - \mu)R(\mu)\bigr)" /> である。仮定より <InlineMath math="\|(\lambda - \mu)R(\mu)\| < 1" /> なので、ノイマン級数（Theorem 3.2-2）により括弧内は可逆である。その逆を級数で書けば展開式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">展開式から、<InlineMath math="\mu" /> における微分は <InlineMath math="R'(\mu) = R(\mu)^2" /> です。また <InlineMath math="\|R(\mu)\| \ge 1/d(\mu, \sigma(T))" /> がわかり、スペクトルに近づくとレゾルベントは発散します。</p>

            <ContentBox type="example" title="Example 10.1-4 (掛け算作用素のレゾルベント)">
                <p>Example 10.1-2 の <InlineMath math="T" /> では <InlineMath math="R(\lambda)" /> は <InlineMath math="1/(t - \lambda)" /> の掛け算で、<InlineMath math="\|R(\lambda)\| = 1/d(\lambda, [0,1])" /> である。この例では上の不等式が等号になる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="関数解析の中心としてのレゾルベント">
                <p>レゾルベントは、方程式 <InlineMath math="(T - \lambda)x = y" /> の解を与える作用素です。複素平面上の線積分で <InlineMath math="f(T) = -\frac{1}{2\pi i}\oint f(\lambda)R(\lambda)\,d\lambda" /> と定める正則関数計算（ダンフォード積分）や、非有界作用素・作用素半群の理論は、すべてレゾルベントを通じて進みます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§10.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="T - \lambda I" /> が可逆でない <InlineMath math="\lambda" /> の全体がスペクトルである（Definition 10.1-1）。</li>
                    <li>スペクトルは点・連続・剰余の3種に分かれる（Definition 10.1-2）。</li>
                    <li>レゾルベント集合は開で、レゾルベントは解析的である（Theorem 10.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
