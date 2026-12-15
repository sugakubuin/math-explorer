import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420a } from '../figures/Figures';

export default function StatisticalModel() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">確率論では、分布が与えられたところから出発して、事象の確率や確率変数の平均を計算しました。統計学が扱う問いは向きが逆です。手元にあるのは観測されたデータだけで、そのデータを生み出した分布は分かりません。データから分布についての情報を引き出すことが目的になります。</p>

            <p className="leading-relaxed">この逆向きの推論を数学にするには、約束が必要です。データは何らかの確率変数の実現値であるとみなし、分布の候補をあらかじめ集合として用意しておきます。どの候補が正しいかは分からないが、候補のどれかが正しい、という立場です。この節では、この約束を言葉にします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">標本と母集団</h2>

            <p className="leading-relaxed">まず、データの作られ方を定めます。同じ条件のもとで独立に繰り返した観測が、もっとも基本的な形です。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (無作為標本)">
                <p><InlineMath math="(\mathcal{X}, \mathcal{A})" /> を可測空間とする。確率空間の上の <InlineMath math="\mathcal{X}" /> に値をとる確率変数 <InlineMath math="X_1, \dots, X_n" /> が独立で、すべて同じ分布 <InlineMath math="P" /> に従うとき、組 <InlineMath math="X = (X_1, \dots, X_n)" /> を <InlineMath math="P" /> からの大きさ <InlineMath math="n" /> の<b>無作為標本</b>（random sample）という。<InlineMath math="P" /> を<b>母集団分布</b>、観測された値 <InlineMath math="x = (x_1, \dots, x_n)" /> を<b>実現値</b>または<b>データ</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (コイン投げ)">
                <p>表の出る確率が <InlineMath math="p" /> のコインを <InlineMath math="n" /> 回投げ、表を <InlineMath math="1" />、裏を <InlineMath math="0" /> と記録する。<InlineMath math="X_1, \dots, X_n" /> はベルヌーイ分布からの無作為標本で、記録された <InlineMath math="0" /> と <InlineMath math="1" /> の列が実現値である。</p>
            </ContentBox>

            <p className="leading-relaxed">大文字は観測する前の確率変数、小文字は観測した後の値を表します。推測の良し悪しは、実現値の1組を見ても判定できません。確率変数の段階で、どの程度の確率でどのくらい外れるかを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">統計モデル</h2>

            <p className="leading-relaxed">次に、分布の候補の集まりを定めます。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (統計モデル)">
                <p>標本空間上の確率分布の族 <InlineMath math="\{ P_\theta : \theta \in \Theta \}" /> を<b>統計モデル</b>（statistical model）といい、<InlineMath math="\theta" /> を<b>パラメータ</b>、<InlineMath math="\Theta" /> を<b>パラメータ空間</b>という。<InlineMath math="\Theta" /> が <InlineMath math="\mathbb{R}^k" /> の部分集合のとき<b>パラメトリックモデル</b>、有限次元のパラメータでは表せないとき<b>ノンパラメトリックモデル</b>という。<InlineMath math="\theta \neq \theta'" /> ならば <InlineMath math="P_\theta \neq P_{\theta'}" /> となるとき、モデルは<b>識別可能</b>（identifiable）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (正規モデル)">
                <p>正規分布の族 <InlineMath math="N(\mu, \sigma^2)" /> は、<InlineMath math="\theta = (\mu, \sigma^2)" /> をパラメータとする識別可能なモデルである。平均と分散が分布から定まるからである。一方、<InlineMath math="N(\mu_1 + \mu_2, 1)" /> を <InlineMath math="(\mu_1, \mu_2)" /> で番号づけると、和が同じ2組は同じ分布を与えるので識別可能でない。</p>
            </ContentBox>

            <p className="leading-relaxed">識別可能でないパラメータは、データがいくら多くても区別できません。推測を考える前に確かめておくべき性質です。</p>

            <p className="leading-relaxed">モデルを解析するには、分布を密度で書けると便利です。離散型と連続型をまとめて扱うために、次の言葉を用意します。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (支配されたモデル)">
                <p><InlineMath math="\sigma" />-有限な測度 <InlineMath math="\nu" /> があって、すべての <InlineMath math="\theta" /> について <InlineMath math="P_\theta" /> が <InlineMath math="\nu" /> に関して絶対連続であるとき、モデルは <InlineMath math="\nu" /> に<b>支配されている</b>という。ラドン・ニコディムの定理により、次の密度が定まる。</p>
                <BlockMath math="p_\theta = \frac{dP_\theta}{d\nu}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (支配測度)">
                <p>正規モデルはルベーグ測度に支配され、<InlineMath math="p_\theta" /> は通常の確率密度関数である。ベルヌーイモデルは <InlineMath math="\{0, 1\}" /> の上の数え上げ測度に支配され、<InlineMath math="p_\theta(x) = \theta^x (1 - \theta)^{1 - x}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">独立性があると、標本全体の密度は1個分の密度の積になります。以下の章で何度も使う形です。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (無作為標本の密度)">
                <p>1個の観測の分布が <InlineMath math="\nu" /> に関する密度 <InlineMath math="p_\theta" /> をもつとき、大きさ <InlineMath math="n" /> の無作為標本は直積測度 <InlineMath math="\nu^n" /> に関して次の密度をもつ。</p>
                <BlockMath math="p_\theta(x_1, \dots, x_n) = \prod_{i=1}^n p_\theta(x_i)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>独立性より、可測集合の直積 <InlineMath math="A_1 \times \dots \times A_n" /> の確率は <InlineMath math="P_\theta(A_i)" /> の積である。各因子を密度の積分で書き、トネリの定理を使うと、これは右辺の関数の <InlineMath math="A_1 \times \dots \times A_n" /> 上の積分に等しい。直積集合の全体は <InlineMath math="\pi" /> 系で、直積の加法族を生成するから、2つの確率測度はすべての可測集合で一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">統計量</h2>

            <p className="leading-relaxed">データは長い数の列なので、そのままでは見通しがききません。データから計算される量に要約します。</p>

            <ContentBox type="definition" title="Definition 1.1-4 (統計量)">
                <p>標本空間 <InlineMath math="\mathcal{X}^n" /> から <InlineMath math="\mathbb{R}^k" /> への可測写像 <InlineMath math="T" /> で、未知のパラメータに依存しないものを考える。確率変数 <InlineMath math="T(X_1, \dots, X_n)" /> を<b>統計量</b>（statistic）といい、その分布を<b>標本分布</b>（sampling distribution）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (統計量とそうでない量)">
                <p>正規モデルで、平均値 <InlineMath math="(X_1 + \dots + X_n)/n" /> や最大値は統計量である。これらから未知の <InlineMath math="\mu" /> を引いた量は、観測値だけからは計算できないので統計量ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">統計量の分布は、一般にパラメータによって変わります。この依存の仕方こそが、データからパラメータを知る手がかりです。全体の流れを図にまとめます。</p>

            <Figure label="Figure 1.1-1" caption={<>母集団分布から標本が得られ、統計量を通して母集団を推測する</>}>
                <Fig420a />
            </Figure>

            <ContentBox type="remark" title="モデルは仮定であること">
                <p>統計モデルは自然が与えるものではなく、分析する側がおく仮定です。仮定が広すぎると推測の精度が落ち、狭すぎると真の分布が候補から漏れます。第8章では、データを使ってモデルを点検する方法を扱います。また第3章と第7章では、仮定が弱くても使える方法を紹介します。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、もっとも基本的な統計量である平均と分散を調べます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無作為標本は独立同分布な確率変数の組で、データはその実現値である。</li>
                    <li>統計モデルは分布の候補の族で、識別可能性は区別できるための条件である。</li>
                    <li>支配されたモデルでは、標本の密度は1個分の密度の積になる。</li>
                    <li>統計量はパラメータに依存しない標本の関数で、その分布が推測の基礎になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
