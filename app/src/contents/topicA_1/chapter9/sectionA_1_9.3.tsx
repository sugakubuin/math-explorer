import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1oo } from '../figures/Figures';

export default function MaxFlowMinCut() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">水をどれだけ流せるかの上限は、網の中の「狭い所」で決まります。ソース側とシンク側に網を切り分けたとき、切り口の管の太さの合計より多くは流せません。</p>

            <p className="leading-relaxed">最も狭い切り口の太さまで、実際に流せるのでしょうか。答えは「はい」で、これが最大流最小カット定理です。</p>

            <p className="leading-relaxed">この節では、この定理を証明し、具体的なネットワークで確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カット</h2>

            <p className="leading-relaxed">切り分け方を定めます。</p>

            <ContentBox type="definition" title="Definition 9.3-1 (カット)">
                <p>頂点を、<InlineMath math="s \in S" />、<InlineMath math="t \in T" /> となる2組 <InlineMath math="S" /> と <InlineMath math="T = V - S" /> に分けたものを <b><InlineMath math="s" />-<InlineMath math="t" /> カット</b>（cut）という。<InlineMath math="S" /> から <InlineMath math="T" /> へ向かう弧の容量の和を<b>カットの容量</b>といい、次のように書く。</p>
                <BlockMath math="c(S, T) = \sum_{u \in S, \, v \in T} c(u, v)" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-1 (ネットワークNのカット)">
                <p><InlineMath math="N" /> で <InlineMath math="S = \{s\}" /> のとき容量は <InlineMath math="3 + 2 = 5" />、<InlineMath math="S = \{s, a\}" /> のとき <InlineMath math="2 + 2 + 2 = 6" />、<InlineMath math="S = \{s, a, b\}" /> のとき <InlineMath math="2 + 3 = 5" /> である。</p>
            </ContentBox>

            <Figure label="Figure 9.3-1" caption={<>ネットワーク <InlineMath math="N" /> の最小カット <InlineMath math="S = \{s\}" />。容量は <InlineMath math="5" /></>}>
                <FigA1oo />
            </Figure>

            <p className="leading-relaxed"><InlineMath math="T" /> から <InlineMath math="S" /> へ戻る弧は、容量に数えないことに注意してください。</p>

            <ContentBox type="proposition" title="Proposition 9.3-1 (弱い双対性)">
                <p>任意のフロー <InlineMath math="f" /> と任意のカット <InlineMath math="(S, T)" /> について、次が成り立つ。</p>
                <BlockMath math="|f| \leq c(S, T)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> のすべての頂点の正味の流出量を足すと、<InlineMath math="s" /> 以外は <InlineMath math="0" /> なので <InlineMath math="|f|" /> になる。両端が <InlineMath math="S" /> の弧は足して引かれて消えるので、<InlineMath math="|f|" /> は <InlineMath math="S" /> から <InlineMath math="T" /> の流量の和から、<InlineMath math="T" /> から <InlineMath math="S" /> の流量の和を引いた値である。前者は <InlineMath math="c(S,T)" /> 以下で後者は <InlineMath math="0" /> 以上なので、<InlineMath math="|f| \leq c(S,T)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最大流最小カット定理</h2>

            <p className="leading-relaxed">3つの条件が同値になります。</p>

            <ContentBox type="theorem" title="Theorem 9.3-1 (最大性の特徴づけ)">
                <p>フロー <InlineMath math="f" /> について、次の3条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="f" /> は最大フローである。</p>
                <p className="mt-2">(2) <InlineMath math="D_f" /> に増加路がない。</p>
                <p className="mt-2">(3) <InlineMath math="|f| = c(S, T)" /> となるカット <InlineMath math="(S, T)" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2)：増加路があれば値を増やせる。(3) から (1)：弱い双対性より、どのフローの値も <InlineMath math="c(S,T) = |f|" /> を超えない。</p>
                <p className="mt-2">(2) から (3)：<InlineMath math="S" /> を、<InlineMath math="D_f" /> で <InlineMath math="s" /> から到達できる頂点の全体とする。増加路がないので <InlineMath math="t \notin S" /> である。<InlineMath math="S" /> から <InlineMath math="T" /> への弧は、残余の順向きの弧がないので <InlineMath math="f(e) = c(e)" /> である。<InlineMath math="T" /> から <InlineMath math="S" /> への弧は、逆向きの残余の弧がないので <InlineMath math="f(e) = 0" /> である。前の命題の証明の式に代入すると、<InlineMath math="|f| = c(S,T)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この特徴づけと、手順が終了することを組み合わせると、目標の定理になります。</p>

            <ContentBox type="corollary" title="Corollary 9.3-1 (最大流最小カット定理)">
                <p>容量が整数のネットワークでは、最大フローの値と、カットの容量の最小値は等しい。整数の値の最大フローがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>整数容量ではフォード＝ファルカーソン法が終了し、増加路のない整数フロー <InlineMath math="f" /> が得られる。上の定理より <InlineMath math="|f| = c(S,T)" /> となるカットがある。弱い双対性より、このカットは最小で、<InlineMath math="f" /> は最大である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これまでの例で、定理の主張を確かめます。</p>

            <ContentBox type="example" title="Example 9.3-2 (ネットワークNの確認)">
                <p>値 <InlineMath math="5" /> のフローと、容量 <InlineMath math="5" /> のカット <InlineMath math="S = \{s\}" /> があるので、最大値も最小容量も <InlineMath math="5" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">容量が有理数の場合は、分母を払えば整数の場合に帰着できます。実数の容量でも定理は成り立ちます。次の節で、増加路の選び方を決めれば手順が必ず終わることを示すからです。</p>

            <ContentBox type="remark" title="最適化の双対性">
                <p>最大流の問題は線形計画問題で、最小カットはその双対問題の整数の解にあたります。一方の解が他方の最適性の証明書になる、という関係はケーニヒの定理でも現れました。</p>
            </ContentBox>

            <p className="leading-relaxed">定理の実用上の意味は、最適であることの確認が簡単になることです。流し方を提案されたとき、それと同じ容量のカットが示されれば、ほかの流し方を調べなくても、最大だと分かります。</p>

            <p className="leading-relaxed">最小カットは、ネットワークの隘路を表します。流量を増やしたければ、最小カットの弧の容量を増やさなければなりません。それ以外の弧をいくら太くしても、最大値は変わりません。</p>

            <p className="leading-relaxed">最小カットは1つとは限りません。どの最小カットにも含まれる弧を太くしても、ほかの最小カットが残れば値は増えないことに注意しましょう。</p>

            <p className="leading-relaxed">次の節では、手順の回数を見積もります。</p>

            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>カットの容量は、<InlineMath math="S" /> から <InlineMath math="T" /> への弧の容量の和である</li>
                    <li>どのフローの値も、どのカットの容量以下である</li>
                    <li>最大フローは、増加路がないフローと同じである</li>
                    <li>最大フローの値と最小カットの容量は等しい</li>
                </ul>
            </ContentBox>
        </section>
    );
}
