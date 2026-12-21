import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function RegularExpressionMatching() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">テキストエディタの検索、ログの抽出、入力欄の形式の検査など、正規表現を使う場面は、数多くあります。そこで、「ある文字列が、正規表現に合うか」を判定する、マッチングのアルゴリズムが必要になります。第 2 章で、正規表現から <InlineMath math="\varepsilon" />-NFA を作る構成（Proposition 2.1-2）を学びましたが、これは、そのまま、効率のよいマッチングのアルゴリズムになります。</p>

            <p className="leading-relaxed">この節では、まず、文字列全体が合うかどうか（全体一致）と、文字列の一部が合うかどうか（部分一致）を定義します。次に、正規表現から作る NFA の大きさが、式の大きさに比例することを確かめ、NFA の状態の集合を追跡することで、式の長さ <InlineMath math="m" /> と入力の長さ <InlineMath math="n" /> に対して、<InlineMath math="O(mn)" /> の手間でマッチングできることを示します。また、必要になった状態だけを、その場で作る DFA の方法を説明します。最後に、多くのライブラリが使うバックトラック法が、最悪の場合に指数的な時間を要する例を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マッチングの問題とトンプソンの NFA</h2>

            <ContentBox type="definition" title="Definition 5.3-1 (全体一致と部分一致)">
                <p>正規表現 <InlineMath math="r" /> と語 <InlineMath math="w" /> に対し、<InlineMath math="w \in L(r)" /> であることを、<InlineMath math="r" /> が <InlineMath math="w" /> に<b>全体一致（full match）</b>するという。<InlineMath math="w" /> のある部分語 <InlineMath math="u" /> が <InlineMath math="u \in L(r)" /> をみたすとき、<InlineMath math="r" /> が <InlineMath math="w" /> に<b>部分一致（partial match, search）</b>するという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (全体一致と部分一致)">
                <p><InlineMath math="r = ab^*" /> とする。語 <InlineMath math="xabbz" /> には、部分語 <InlineMath math="abb \in L(r)" /> があるので、部分一致する。ただし、語全体は <InlineMath math="L(r)" /> に属さないので、全体一致はしない。語 <InlineMath math="abb" /> は、全体一致する。</p>
                <p className="mt-2">部分一致は、全体一致に帰着できる。<InlineMath math="r" /> が <InlineMath math="w" /> に部分一致することは、<InlineMath math="w \in L(\Sigma^* r \Sigma^*)" /> と同値だからである。ここで <InlineMath math="\Sigma^*" /> は、アルファベットの文字の和集合のクリーネ閉包を表す正規表現である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、全体一致を考えます。第 2 章の構成（Proposition 2.1-2）で作る <InlineMath math="\varepsilon" />-NFA を、トンプソンの NFA と呼びます。その大きさが、式の大きさに比例することが、アルゴリズムの効率の出発点です。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (トンプソンの NFA の大きさ)">
                <p>正規表現 <InlineMath math="r" /> の大きさ <InlineMath math="|r|" />（Proposition 2.1-2 と同じく、<InlineMath math="\varnothing" />、<InlineMath math="\varepsilon" />、文字、演算の出現数の合計）を <InlineMath math="m" /> とする。<InlineMath math="r" /> から作るトンプソンの NFA の状態数は <InlineMath math="2m" /> 以下、遷移の個数は <InlineMath math="4m" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>状態数の評価は、Proposition 2.1-2 (3) で示した。遷移の個数 <InlineMath math="t(r)" /> を、<InlineMath math="r" /> の構造に関する帰納法で評価する。<InlineMath math="r = \varnothing" /> では 0 個、<InlineMath math="r = \varepsilon" /> と <InlineMath math="r = a" /> では 1 個で、いずれも <InlineMath math="4|r|" /> 以下である。<InlineMath math="r = r_1 \mid r_2" /> では、新しい <InlineMath math="\varepsilon" /> 遷移が 4 個加わるので、<InlineMath math="t(r) = t(r_1) + t(r_2) + 4 \le 4(|r_1| + |r_2| + 1) = 4|r|" /> である。<InlineMath math="r = r_1r_2" /> では、<InlineMath math="\varepsilon" /> 遷移が 1 個加わるので <InlineMath math="t(r) = t(r_1) + t(r_2) + 1 \le 4|r|" /> である。<InlineMath math="r = r_1^*" /> では、<InlineMath math="\varepsilon" /> 遷移が 4 個加わるので <InlineMath math="t(r) = t(r_1) + 4 \le 4|r|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この評価を、具体的な正規表現で確かめます。</p>

            <ContentBox type="example" title="Example 5.3-2 ((a | b)*abb の NFA)">
                <p><InlineMath math="r = (a \mid b)^*abb" /> では、文字が 5 個、演算が <InlineMath math="\mid" />、<InlineMath math="{}^*" />、連接 3 個の 5 個なので、<InlineMath math="m = 10" /> である。トンプソンの NFA の状態数は、文字の部品が <InlineMath math="2 \times 5 = 10" />、和集合で 2、クリーネ閉包で 2 の、合計 14 で、上限 <InlineMath math="2m = 20" /> を超えない。遷移は、文字による 5 本と、<InlineMath math="\varepsilon" /> 遷移が和集合で 4 本、クリーネ閉包で 4 本、連接で 3 本の、合計 16 本で、上限 <InlineMath math="4m = 40" /> を超えない。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>Example 5.3-2 のトンプソンの NFA（14 状態）。点線は <InlineMath math="\varepsilon" /> 遷移を表す。左側のループが <InlineMath math="(a \mid b)^*" /> に、右側の 3 つの連なりが <InlineMath math="abb" /> に対応する。</>}>
                <Fig5_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">NFA の同時シミュレーション</h2>

            <p className="leading-relaxed">NFA が受理するかどうかを調べるのに、すべての経路を 1 本ずつたどる必要はありません。部分集合構成（Theorem 1.3-1）の考え方で、「いま、いる可能性のある状態の集合」を 1 つ持ち、文字を読むたびに、その集合を更新すればよいのです。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (正規表現のマッチングの計算量)">
                <p>長さ <InlineMath math="m" /> の正規表現 <InlineMath math="r" /> と長さ <InlineMath math="n" /> の語 <InlineMath math="w" /> に対し、<InlineMath math="w \in L(r)" /> かどうかを、<InlineMath math="O(mn)" /> の時間で判定できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r" /> のトンプソンの NFA <InlineMath math="N" /> を作る。Proposition 5.3-1 により、<InlineMath math="N" /> の状態数と遷移の個数は <InlineMath math="O(m)" /> であり、作るのに <InlineMath math="O(m)" /> の時間がかかる。<InlineMath math="w = a_1 \cdots a_n" /> を読みながら、集合 <InlineMath math="S_k" /> を、<InlineMath math="S_0 = \mathrm{ECL}(\{q_0\})" />、<InlineMath math="\displaystyle S_k = \mathrm{ECL}\bigl(\bigcup_{p \in S_{k-1}} \delta(p, a_k)\bigr)" /> で更新する（Definition 1.4-2）。<InlineMath math="S_k" /> は <InlineMath math="N" /> が <InlineMath math="a_1 \cdots a_k" /> を読んだあとにいる可能性のある状態の全体なので、<InlineMath math="S_n" /> が受理状態を含むことが、<InlineMath math="w \in L(r)" /> と同値である。</p>
                <p className="mt-2">1 回の更新は、<InlineMath math="S_{k-1}" /> の各状態から、文字 <InlineMath math="a_k" /> による遷移をたどり、続いて <InlineMath math="\varepsilon" /> 遷移を、既に集合にある状態を重複して調べないようにたどればよい。この手間は、各遷移を高々 1 回調べるので、遷移の個数 <InlineMath math="O(m)" /> に比例する。それを <InlineMath math="n" /> 回くり返すので、全体で <InlineMath math="O(m) + O(mn) = O(mn)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">状態の集合の更新は、入力ごとにやり直す必要はありません。同じ集合と文字の組は、同じ結果になるので、一度求めた結果を覚えておけば、2 度目以降は、すぐに答えられます。これは、部分集合構成の DFA を、必要になった部分だけ、その場で作っていることに当たります。</p>

            <ContentBox type="proposition" title="Proposition 5.3-2 (遅延 DFA)">
                <p>NFA の状態の集合を DFA の状態とみなし、遷移を、初めて必要になったときに計算して保存する方法をとる。長さ <InlineMath math="n" /> の語を読むとき、作られる DFA の状態は、初期状態を含めて、高々 <InlineMath math="n + 1" /> 個である。また、全体の時間は <InlineMath math="O(mn)" /> であり、すでに保存された遷移をたどるステップは、定数時間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>読み進むたびに、現在の集合を 1 つずつ使うので、作られる状態は、<InlineMath math="S_0, S_1, \ldots, S_n" /> の高々 <InlineMath math="n + 1" /> 個である。遷移を新しく計算するのは、集合と文字の組を初めて使うときだけで、1 回の計算は <InlineMath math="O(m)" /> であり、それが高々 <InlineMath math="n" /> 回なので、<InlineMath math="O(mn)" /> である。保存された遷移の再利用は、表を引くだけなので定数時間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">遅延 DFA の動作を、具体的な語で見ます。</p>

            <ContentBox type="example" title="Example 5.3-3 (遅延 DFA による babb の判定)">
                <p>Example 5.3-2 の <InlineMath math="r = (a \mid b)^*abb" /> で、語 <InlineMath math="babb" /> を判定する。状態の集合は <InlineMath math="S_0 \to S_1 \to S_2 \to S_3 \to S_4" /> と更新され、異なる集合は、高々 <InlineMath math="n + 1 = 5" /> 個である。最後の <InlineMath math="S_4" /> が受理状態を含むので、<InlineMath math="babb \in L(r)" /> である。同じ語をもう一度読むとき、すべての遷移は保存されているので、集合の計算はなく、表を 4 回引くだけで判定できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">バックトラック法の落とし穴</h2>

            <p className="leading-relaxed">多くのプログラミング言語の正規表現ライブラリは、状態の集合ではなく、1 本の経路をたどり、行き止まりで引き返して別の経路を試す、バックトラック法を使います。実装が簡単で、後方参照などの拡張もできますが、最悪の場合に、計算時間が指数的に爆発することがあります。</p>

            <ContentBox type="proposition" title="Proposition 5.3-3 (指数的な経路の個数)">
                <p>正規表現 <InlineMath math="r = (a \mid aa)^*b" /> と、語 <InlineMath math="a^n" /> を考える。<InlineMath math="a^n" /> を <InlineMath math="a" /> と <InlineMath math="aa" /> の並びに分ける方法の個数は <InlineMath math="F_{n+1}" />（フィボナッチ数。<InlineMath math="F_1 = F_2 = 1" />）であり、バックトラック法は、<InlineMath math="r" /> が <InlineMath math="a^n" /> に一致しないと結論するまでに、そのすべてを試す。この個数は <InlineMath math="n" /> について指数的に増える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>並びの個数を <InlineMath math="f(n)" /> とおく。最初のブロックが <InlineMath math="a" /> なら、残りの <InlineMath math="a^{n-1}" /> の並べ方が <InlineMath math="f(n-1)" /> 通りで、<InlineMath math="aa" /> なら <InlineMath math="f(n-2)" /> 通りなので、<InlineMath math="f(n) = f(n-1) + f(n-2)" />（<InlineMath math="n \ge 2" />）であり、<InlineMath math="f(0) = f(1) = 1" /> である。したがって <InlineMath math="f(n) = F_{n+1}" /> であり、<InlineMath math="F_{n+1} \ge \varphi^{n-1}" />（<InlineMath math="\varphi = (1 + \sqrt{5})/2 > 1" />）が、<InlineMath math="n" /> に関する帰納法でわかる。語に <InlineMath math="b" /> がないので、どの並びも最後の <InlineMath math="b" /> で失敗し、バックトラック法は、すべての並びを試してから、拒否する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この個数を、n = 5 の場合に書き出します。</p>

            <ContentBox type="example" title="Example 5.3-4 (n = 5 の並び)">
                <p><InlineMath math="a^5" /> を <InlineMath math="a" />（記号 1）と <InlineMath math="aa" />（記号 2）に分ける方法は、<InlineMath math="f(2) = 2" />、<InlineMath math="f(3) = 3" />、<InlineMath math="f(4) = 5" /> と進んで、<InlineMath math="f(5) = 8" /> 通りである。具体的には、次のとおりである。</p>
                <BlockMath math="11111,\ 1112,\ 1121,\ 1211,\ 2111,\ 122,\ 212,\ 221" />
                <p className="mt-2">一方、Theorem 5.3-1 の方法は、<InlineMath math="n = 5" /> でも <InlineMath math="n = 50" /> でも、並びの個数に関係なく、<InlineMath math="O(mn)" /> で拒否する。<InlineMath math="n = 50" /> では、並びの個数は <InlineMath math="F_{51}" /> で、200 億を超える。</p>
            </ContentBox>

            <p className="leading-relaxed">この現象の実際上の意味について、補足します。</p>

            <ContentBox type="remark" title="正規表現のサービス拒否攻撃と、拡張機能">
                <p>この現象を悪用して、入力の検査に時間がかかるように仕向ける攻撃が、実際に知られています。対策には、Theorem 5.3-1 のような、状態の集合を使う実装（RE2 など）を選ぶ方法があります。一方、後方参照のように、正規表現の定義（Definition 2.1-1）を超える機能は、正規言語を超える言語を表せ、マッチングの問題自体が計算量の面で難しくなることが知られています。この種の機能を使うかどうかは、効率と表現力の間の選択です。</p>
            </ContentBox>

            <p className="leading-relaxed">第 5 章はここまでです。理論で得た、機械と文法の同値性が、実際のソフトウェアの、構文解析とマッチングを支えていることを見ました。第 6 章では、正規言語を、さらに別の側から眺めます。代数、無限語、論理の言葉です。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規表現から作るトンプソンの NFA は、式の大きさに比例する大きさをもつ（Proposition 5.3-1）。</li>
                    <li>NFA の状態の集合を追跡すれば、<InlineMath math="O(mn)" /> でマッチングできる（Theorem 5.3-1）。遷移を必要なときに作る遅延 DFA で、くり返し判定も速くなる。</li>
                    <li>バックトラック法は、最悪の場合に指数時間を要する（Proposition 5.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
