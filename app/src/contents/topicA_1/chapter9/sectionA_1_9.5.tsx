import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1pp } from '../figures/Figures';

export default function MengerTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">通信網で、2地点の間に独立な経路が何本あるかは、信頼性の指標になります。経路が3本あり、どれも回線を共有しないなら、回線が2本壊れても通信できます。</p>

            <p className="leading-relaxed">逆に、2本の回線を切るだけで通信が途絶えるなら、独立な経路は2本しかありません。</p>

            <p className="leading-relaxed">この2つの数が一致することを述べるのがメンガーの定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">辺を共有しない道</h2>

            <p className="leading-relaxed">容量をすべて <InlineMath math="1" /> にしたネットワークを使います。以下の道は、有向グラフでは有向道とします。</p>

            <ContentBox type="theorem" title="Theorem 9.5-1 (メンガーの定理（弧の版）)">
                <p>有向グラフの異なる2頂点 <InlineMath math="s, t" /> について、弧を共有しない <InlineMath math="s" /> から <InlineMath math="t" /> への道の最大本数は、除くと <InlineMath math="s" /> から <InlineMath math="t" /> へ行けなくなる弧の最小本数に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> 本の弧を共有しない道があれば、遮断には各道から1本ずつ弧を除く必要があるので、最大本数は最小本数以下である。</p>
                <p className="mt-2">容量をすべて <InlineMath math="1" /> にすると、最大流最小カット定理より、整数の最大フロー <InlineMath math="f" /> があり、値は最小カット <InlineMath math="(S,T)" /> の容量に等しい。<InlineMath math="S" /> から <InlineMath math="T" /> への弧を除くと <InlineMath math="t" /> に行けないので、最小の遮断の本数は <InlineMath math="|f|" /> 以下である。<InlineMath math="f(e) = 1" /> の弧だけを考える。流量保存から、<InlineMath math="s" /> から出発して流量のある弧をたどると <InlineMath math="t" /> に着く（途中で閉路ができたら、その閉路の流量を除く）。その道の弧の流量を <InlineMath math="0" /> にすると値が <InlineMath math="1" /> 減るフローになる。繰り返すと、弧を共有しない道が <InlineMath math="|f|" /> 本得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の両辺の値を、小さな例で確かめます。</p>

            <ContentBox type="example" title="Example 9.5-1 (2本の独立な道)">
                <p><InlineMath math="C_4" /> の向かい合う2頂点 <InlineMath math="s, t" /> の間には、辺を共有しない道が <InlineMath math="2" /> 本あり、<InlineMath math="s" /> に接続する <InlineMath math="2" /> 辺を除くと行けなくなる。両方の値は <InlineMath math="2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">無向グラフの辺は、2本の逆向きの弧に置き換えます。最大フローで両向きに流れがあれば打ち消せるので、無向グラフでも同じ等式が成り立ちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">頂点を共有しない道</h2>

            <p className="leading-relaxed">途中の頂点も共有しないことを要求すると、頂点を除く版になります。<InlineMath math="s" /> と <InlineMath math="t" /> の間の道が、端点以外の頂点を共有しないとき、<b>内素</b>（internally disjoint）であるといいます。</p>

            <ContentBox type="theorem" title="Theorem 9.5-2 (メンガーの定理（頂点の版）)">
                <p>グラフの隣接しない2頂点 <InlineMath math="s, t" /> について、内素な <InlineMath math="s" />-<InlineMath math="t" /> 道の最大本数は、除くと <InlineMath math="s" /> と <InlineMath math="t" /> が別の成分になる、<InlineMath math="s, t" /> 以外の頂点の最小個数に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s, t" /> 以外の各頂点 <InlineMath math="v" /> を、<InlineMath math="v^-" /> と <InlineMath math="v^+" /> の2点と弧 <InlineMath math="v^- \to v^+" /> に置き換える。辺 <InlineMath math="uv" /> は弧 <InlineMath math="u^+ \to v^-" /> と <InlineMath math="v^+ \to u^-" /> にする（<InlineMath math="s^+ = s" />、<InlineMath math="t^- = t" /> とする）。分割の弧の容量は <InlineMath math="1" />、他の弧の容量は <InlineMath math="n" /> とする。最大フローは整数で、最小カットの容量は <InlineMath math="n" /> 未満なので、カットは分割の弧だけを横切る。それは頂点の遮断にあたる。整数フローを道に分解すると、各分割の弧には高々 <InlineMath math="1" /> なので、内素な道が得られる。逆向きの不等式は、各道から1頂点ずつ除く必要があることから分かる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 9.5-1" caption={<>頂点 <InlineMath math="v" /> を2点に分け、間の弧の容量を <InlineMath math="1" /> にする</>}>
                <FigA1pp />
            </Figure>

            <ContentBox type="definition" title={<span>Definition 9.5-1 (<InlineMath math="k" /> 連結)</span>}>
                <p>頂点が <InlineMath math="k + 1" /> 個以上で、どの <InlineMath math="k - 1" /> 個以下の頂点を除いても連結なグラフを <b><InlineMath math="k" /> 連結</b>（<InlineMath math="k" />-connected）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.5-2 (輪と完全グラフ)">
                <p><InlineMath math="C_n" />（<InlineMath math="n \geq 3" />）は <InlineMath math="2" /> 連結だが、隣接しない2頂点を除くと分かれるので（<InlineMath math="n \geq 4" />）<InlineMath math="3" /> 連結ではない。<InlineMath math="K_4" /> は <InlineMath math="3" /> 連結である。</p>
            </ContentBox>

            <p className="leading-relaxed">この定義と定理を組み合わせると、連結度と道の本数の関係が得られます。</p>

            <ContentBox type="corollary" title="Corollary 9.5-1 (ホイットニーの定理)">
                <p><InlineMath math="k" /> 連結グラフの任意の異なる2頂点の間には、<InlineMath math="k" /> 本の内素な道がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s, t" /> が隣接しなければ、遮断には <InlineMath math="k" /> 個以上の頂点が必要なので、定理から従う。隣接する場合は、<InlineMath math="G - st" /> で <InlineMath math="k - 1" /> 本を示せばよい。<InlineMath math="G - st" /> で <InlineMath math="k - 2" /> 個以下の頂点の集合 <InlineMath math="X" /> が <InlineMath math="s" /> と <InlineMath math="t" /> を分けるとする。頂点は <InlineMath math="k+1" /> 個以上なので、<InlineMath math="X, s, t" /> 以外の頂点 <InlineMath math="w" /> がある。<InlineMath math="w" /> は <InlineMath math="G - st - X" /> で <InlineMath math="s" /> と別の成分か <InlineMath math="t" /> と別の成分にある。前者なら <InlineMath math="X \cup \{t\}" /> が <InlineMath math="G" /> で <InlineMath math="s" /> と <InlineMath math="w" /> を分け、大きさは <InlineMath math="k - 1" /> 以下なので矛盾する。後者も同様である。辺 <InlineMath math="st" /> の道を合わせて <InlineMath math="k" /> 本になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、設計の問題に直接使えます。</p>

            <ContentBox type="remark" title="通信網の設計">
                <p>通信網を <InlineMath math="k - 1" /> 箇所の故障に耐えるように設計することは、グラフを <InlineMath math="k" /> 連結にすることです。定理は、その性質が「どの2地点にも <InlineMath math="k" /> 本の別経路がある」ことと同じだと保証します。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定義は、この冗長性をグラフの性質として述べたものです。定義のあとで例を確かめます。</p>

            <p className="leading-relaxed">定理は「道がたくさんある」ことと「分断しにくい」ことが同じだと述べています。一方は存在を、他方はすべての遮断の仕方を述べる条件ですから、同値であることは自明ではありません。</p>

            <p className="leading-relaxed">メンガーがこの定理を示したのは1927年で、最大流最小カット定理より30年ほど前です。</p>

            <p className="leading-relaxed">次の節では、最大流を使ってほかの問題を解きます。</p>

            <ContentBox type="note" title="§9.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弧を共有しない道の最大本数は、遮断に必要な弧の最小本数に等しい</li>
                    <li>頂点の版は、頂点を2つに分割して弧の版に帰着する</li>
                    <li><InlineMath math="k" /> 連結グラフには、どの2頂点の間にも <InlineMath math="k" /> 本の内素な道がある</li>
                </ul>
            </ContentBox>
        </section>
    );
}
